import { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, Chip, useTheme, Divider
} from '@mui/material';
import { Calendar, MapPin, DollarSign } from 'lucide-react';
import { getBookingsByUser } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { formatDate, formatCurrency } from '../utils/dateHelpers';

const statusColors = {
  pending: { bg: 'rgba(234,179,8,0.12)', border: 'rgba(234,179,8,0.3)', color: '#eab308' },
  confirmed: { bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.3)', color: '#22c55e' },
  rejected: { bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.3)', color: '#ef4444' },
  completed: { bg: 'rgba(99,102,241,0.12)', border: 'rgba(99,102,241,0.3)', color: '#6366f1' },
};

export default function BookingStatus() {
  const theme = useTheme();
  const { user } = useAuth();
  const gold = theme.palette.gold;
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBookingsByUser(user.id).then(r => { setBookings(r.data); setLoading(false); });
  }, [user.id]);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>
          Reservations
        </Typography>
        <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '2rem' }}>
          My Bookings
        </Typography>
        <Typography sx={{ color: theme.palette.text.secondary, mt: 0.5 }}>
          Track the status of your property reservations.
        </Typography>
      </Box>

      {loading ? (
        <Typography sx={{ color: theme.palette.text.secondary }}>Loading bookings...</Typography>
      ) : bookings.length === 0 ? (
        <Box sx={{
          textAlign: 'center', py: 10,
          background: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 2,
        }}>
          <Calendar size={40} color={theme.palette.text.secondary} style={{ marginBottom: 12 }} />
          <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.5rem', mb: 1 }}>
            No Bookings Yet
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary }}>
            Browse our properties and make your first reservation.
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {bookings.map((b) => {
            const sc = statusColors[b.status] || statusColors.pending;
            return (
              <Grid item xs={12} md={6} key={b.id}>
                <Card sx={{
                  background: theme.palette.background.paper,
                  border: `1px solid ${theme.palette.divider}`, overflow: 'hidden',
                }}>
                  <Box sx={{ height: 4, background: `linear-gradient(90deg, ${gold}, #B87333)` }} />
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem', fontWeight: 500 }}>
                        {b.houseName}
                      </Typography>
                      <Chip
                        label={b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                        size="small"
                        sx={{
                          background: sc.bg, border: `1px solid ${sc.border}`,
                          color: sc.color, fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.05em',
                        }}
                      />
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Calendar size={14} color={gold} />
                        <Typography sx={{ fontSize: '0.85rem', color: theme.palette.text.secondary }}>
                          Check-in: <Box component="span" sx={{ color: theme.palette.text.primary }}>{formatDate(b.checkIn)}</Box>
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Calendar size={14} color={gold} />
                        <Typography sx={{ fontSize: '0.85rem', color: theme.palette.text.secondary }}>
                          Check-out: <Box component="span" sx={{ color: theme.palette.text.primary }}>{formatDate(b.checkOut)}</Box>
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <DollarSign size={14} color={gold} />
                        <Typography sx={{ fontSize: '0.85rem', color: theme.palette.text.secondary }}>
                          Rate: <Box component="span" sx={{ color: theme.palette.text.primary }}>{formatCurrency(b.totalPrice)}/mo</Box>
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ mt: 2.5, pt: 2.5, borderTop: `1px solid ${theme.palette.divider}` }}>
                      <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>
                        Submitted {formatDate(b.createdAt)}
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}
    </Box>
  );
}
