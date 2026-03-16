import { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Grid, Chip, Button,
  useTheme, Divider, Alert
} from '@mui/material';
import { toast } from 'react-hot-toast';
import { getBookings, updateBooking, updateHouse, getHouseById } from '../services/api';
import { formatDate, formatCurrency } from '../utils/dateHelpers';
import { Check, X, UserCheck, Calendar } from 'lucide-react';

const statusColors = {
  pending: { bg: 'rgba(234,179,8,0.12)', border: 'rgba(234,179,8,0.3)', color: '#eab308' },
  confirmed: { bg: 'rgba(34,197,94,0.12)', border: 'rgba(34,197,94,0.3)', color: '#22c55e' },
  rejected: { bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.3)', color: '#ef4444' },
  completed: { bg: 'rgba(99,102,241,0.12)', border: 'rgba(99,102,241,0.3)', color: '#6366f1' },
};

export default function Appointments() {
  const theme = useTheme();
  const gold = theme.palette.gold;
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBookings().then(r => { setBookings(r.data); setLoading(false); });
  }, []);

  const updateStatus = async (booking, status) => {
    try {
      await updateBooking(booking.id, { ...booking, status });
      // If rejecting, free up the house
      if (status === 'rejected') {
        const houseRes = await getHouseById(booking.houseId);
        await updateHouse(booking.houseId, { ...houseRes.data, status: 'available' });
      }
      // If completing checkout, free up the house
      if (status === 'completed') {
        const houseRes = await getHouseById(booking.houseId);
        await updateHouse(booking.houseId, { ...houseRes.data, status: 'available' });
      }
      setBookings(prev => prev.map(b => b.id === booking.id ? { ...b, status } : b));
      toast.success(`Booking ${status}!`);
    } catch {
      toast.error('Action failed. Please try again.');
    }
  };

  if (loading) return <Typography sx={{ color: theme.palette.text.secondary }}>Loading bookings...</Typography>;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>
          Reservations
        </Typography>
        <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '2rem' }}>
          Appointments
        </Typography>
        <Typography sx={{ color: theme.palette.text.secondary, mt: 0.5 }}>
          {bookings.filter(b => b.status === 'pending').length} pending approvals
        </Typography>
      </Box>

      {bookings.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10, background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
          <Calendar size={40} color={theme.palette.text.secondary} style={{ marginBottom: 12 }} />
          <Typography sx={{ color: theme.palette.text.secondary }}>No bookings found.</Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {bookings.map((b) => {
            const sc = statusColors[b.status] || statusColors.pending;
            return (
              <Grid item xs={12} md={6} key={b.id}>
                <Card sx={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, overflow: 'hidden' }}>
                  <Box sx={{ height: 3, background: `linear-gradient(90deg, ${gold}, #B87333)` }} />
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box>
                        <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem', fontWeight: 500 }}>
                          {b.houseName}
                        </Typography>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mt: 0.5 }}>
                          <UserCheck size={13} color={theme.palette.text.secondary} />
                          <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>{b.userName}</Typography>
                        </Box>
                      </Box>
                      <Chip label={b.status.charAt(0).toUpperCase() + b.status.slice(1)} size="small"
                        sx={{ background: sc.bg, border: `1px solid ${sc.border}`, color: sc.color, fontSize: '0.7rem', fontWeight: 600 }} />
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2.5 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>Check-in</Typography>
                        <Typography sx={{ fontSize: '0.8rem' }}>{formatDate(b.checkIn)}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>Check-out</Typography>
                        <Typography sx={{ fontSize: '0.8rem' }}>{formatDate(b.checkOut)}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>Monthly Rate</Typography>
                        <Typography sx={{ fontSize: '0.8rem', color: gold, fontWeight: 600 }}>{formatCurrency(b.totalPrice)}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>Email</Typography>
                        <Typography sx={{ fontSize: '0.8rem' }}>{b.userEmail}</Typography>
                      </Box>
                    </Box>

                    {b.status === 'pending' && (
                      <Box sx={{ display: 'flex', gap: 1.5 }}>
                        <Button
                          variant="contained" startIcon={<Check size={14} />} fullWidth
                          onClick={() => updateStatus(b, 'confirmed')}
                          sx={{ background: 'rgba(34,197,94,0.15)', color: '#22c55e', border: '1px solid rgba(34,197,94,0.3)', boxShadow: 'none',
                            '&:hover': { background: 'rgba(34,197,94,0.25)', boxShadow: 'none' }, fontSize: '0.8rem', py: 1 }}>
                          Confirm
                        </Button>
                        <Button
                          variant="contained" startIcon={<X size={14} />} fullWidth
                          onClick={() => updateStatus(b, 'rejected')}
                          sx={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.25)', boxShadow: 'none',
                            '&:hover': { background: 'rgba(239,68,68,0.22)', boxShadow: 'none' }, fontSize: '0.8rem', py: 1 }}>
                          Reject
                        </Button>
                      </Box>
                    )}

                    {b.status === 'confirmed' && (
                      <Button
                        variant="outlined" fullWidth
                        onClick={() => updateStatus(b, 'completed')}
                        sx={{ borderColor: theme.palette.divider, color: theme.palette.text.secondary, fontSize: '0.8rem', py: 1,
                          '&:hover': { borderColor: gold, color: gold } }}>
                        Mark Checkout Complete
                      </Button>
                    )}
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
