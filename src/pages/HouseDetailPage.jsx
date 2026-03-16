import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box, Container, Grid, Typography, Button, Chip, Dialog,
  DialogContent, IconButton, Rating, Divider, useTheme, Alert
} from '@mui/material';
import { MapPin, Bed, Bath, Square, ChevronLeft, ChevronRight, X, ArrowLeft, Check } from 'lucide-react';
import { getHouseById } from '../services/api';
import { useAuth } from '../context/AuthContext';
import StatusBadge from '../components/StatusBadge';
import BookingForm from '../components/BookingForm';
import { formatCurrency } from '../utils/dateHelpers';

export default function HouseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const theme = useTheme();
  const { user } = useAuth();
  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  const [house, setHouse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgIdx, setImgIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    getHouseById(id).then(r => { setHouse(r.data); setLoading(false); });
  }, [id]);

  if (loading) return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.5rem', color: theme.palette.text.secondary }}>
        Loading property...
      </Typography>
    </Box>
  );

  if (!house) return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Typography>Property not found.</Typography>
    </Box>
  );

  const prev = () => setImgIdx(p => p === 0 ? house.images.length - 1 : p - 1);
  const next = () => setImgIdx(p => p === house.images.length - 1 ? 0 : p + 1);

  return (
    <Box sx={{ minHeight: '100vh', background: isDark ? '#0A0A0A' : '#FAFAF8', pt: 10 }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Back */}
        <Button startIcon={<ArrowLeft size={16} />} onClick={() => navigate('/houses')}
          sx={{ color: theme.palette.text.secondary, mb: 3, '&:hover': { color: gold, background: 'transparent' } }}>
          Back to Properties
        </Button>

        {/* Main Image */}
        <Box sx={{ position: 'relative', borderRadius: 2, overflow: 'hidden', mb: 1.5, cursor: 'pointer', height: { xs: 300, md: 520 } }}
          onClick={() => setLightbox(true)}>
          <Box component="img" src={house.images[imgIdx]} alt={house.title}
            sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <IconButton onClick={(e) => { e.stopPropagation(); prev(); }} sx={{
            position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.55)', color: '#fff', '&:hover': { background: 'rgba(0,0,0,0.8)' },
          }}><ChevronLeft /></IconButton>
          <IconButton onClick={(e) => { e.stopPropagation(); next(); }} sx={{
            position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.55)', color: '#fff', '&:hover': { background: 'rgba(0,0,0,0.8)' },
          }}><ChevronRight /></IconButton>
          <Box sx={{ position: 'absolute', top: 16, right: 16 }}><StatusBadge status={house.status} /></Box>
          <Box sx={{
            position: 'absolute', bottom: 16, right: 16,
            px: 2, py: 0.75, background: 'rgba(0,0,0,0.6)', borderRadius: 1,
          }}>
            <Typography sx={{ color: '#fff', fontSize: '0.8rem' }}>{imgIdx + 1} / {house.images.length}</Typography>
          </Box>
        </Box>

        {/* Thumbnails */}
        <Box sx={{ display: 'flex', gap: 1.5, mb: 5, overflowX: 'auto', pb: 1 }}>
          {house.images.map((img, i) => (
            <Box key={i} onClick={() => setImgIdx(i)}
              sx={{
                width: 90, height: 60, flexShrink: 0, borderRadius: 1, overflow: 'hidden',
                cursor: 'pointer', opacity: i === imgIdx ? 1 : 0.55,
                border: i === imgIdx ? `2px solid ${gold}` : '2px solid transparent',
                transition: 'all 0.2s',
              }}>
              <Box component="img" src={img} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </Box>
          ))}
        </Box>

        <Grid container spacing={5}>
          {/* Left */}
          <Grid item xs={12} md={7}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Chip label={house.type} size="small" sx={{ fontSize: '0.7rem', letterSpacing: '0.06em', background: `${gold}20`, color: gold, fontWeight: 600 }} />
            </Box>
            <Typography variant="h1" sx={{
              fontFamily: '"Cormorant Garamond", serif', fontWeight: 400,
              fontSize: { xs: '2rem', md: '3rem' }, mb: 1.5,
            }}>
              {house.title}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <MapPin size={15} color={theme.palette.text.secondary} />
              <Typography sx={{ color: theme.palette.text.secondary }}>{house.location}</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
              <Rating value={house.rating} precision={0.1} readOnly size="small"
                sx={{ '& .MuiRating-iconFilled': { color: gold } }} />
              <Typography sx={{ color: theme.palette.text.secondary, fontSize: '0.875rem' }}>{house.rating} rating</Typography>
            </Box>

            <Divider sx={{ mb: 3 }} />

            {/* Specs */}
            <Grid container spacing={2} sx={{ mb: 4 }}>
              {[
                { icon: <Bed size={20} />, label: 'Bedrooms', val: house.bedrooms },
                { icon: <Bath size={20} />, label: 'Bathrooms', val: house.bathrooms },
                { icon: <Square size={20} />, label: 'Area', val: `${house.area.toLocaleString()} ft²` },
              ].map((s, i) => (
                <Grid item xs={4} key={i}>
                  <Box sx={{
                    p: 2.5, textAlign: 'center',
                    background: theme.palette.background.paper,
                    border: `1px solid ${theme.palette.divider}`, borderRadius: 2,
                  }}>
                    <Box sx={{ color: gold, display: 'flex', justifyContent: 'center', mb: 1 }}>{s.icon}</Box>
                    <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.5rem', fontWeight: 500 }}>{s.val}</Typography>
                    <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 2 }}>
              About this property
            </Typography>
            <Typography sx={{ color: theme.palette.text.secondary, lineHeight: 1.8, mb: 4 }}>
              {house.description}
            </Typography>

            {/* Amenities */}
            <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 2 }}>
              Amenities
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {house.amenities?.map((a) => (
                <Box key={a} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 2, py: 0.75,
                  background: `${gold}10`, border: `1px solid ${gold}20`, borderRadius: 20 }}>
                  <Check size={12} color={gold} />
                  <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>{a}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Right — Booking Panel */}
          <Grid item xs={12} md={5}>
            <Box sx={{
              p: 3.5, background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 2, position: 'sticky', top: 90,
            }}>
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5, mb: 0.5 }}>
                <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2.5rem', fontWeight: 600, color: gold }}>
                  {formatCurrency(house.price)}
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary }}>/{house.priceType}</Typography>
              </Box>

              <StatusBadge status={house.status} />

              <Divider sx={{ my: 3 }} />

              {house.status === 'available' ? (
                user ? (
                  <BookingForm house={house} onSuccess={() => setBookingOpen(false)} />
                ) : (
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography sx={{ color: theme.palette.text.secondary, mb: 2, fontSize: '0.9rem' }}>
                      Please sign in to book this property.
                    </Typography>
                    <Button variant="contained" fullWidth onClick={() => navigate('/login')}
                      sx={{ background: `linear-gradient(135deg, ${gold}, #B87333)`, color: '#fff', boxShadow: 'none' }}>
                      Sign In to Book
                    </Button>
                  </Box>
                )
              ) : (
                <Alert severity="warning" sx={{ borderRadius: 1 }}>
                  <Typography sx={{ fontWeight: 600, mb: 0.5 }}>Service in Progress</Typography>
                  This property is currently occupied. Please check back later for availability.
                </Alert>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Lightbox */}
      <Dialog open={lightbox} onClose={() => setLightbox(false)} maxWidth="lg" fullWidth
        PaperProps={{ sx: { background: '#000', borderRadius: 2 } }}>
        <DialogContent sx={{ p: 0, position: 'relative' }}>
          <IconButton onClick={() => setLightbox(false)}
            sx={{ position: 'absolute', top: 12, right: 12, zIndex: 10, background: 'rgba(0,0,0,0.6)', color: '#fff' }}>
            <X size={20} />
          </IconButton>
          <Box component="img" src={house.images[imgIdx]} alt={house.title}
            sx={{ width: '100%', maxHeight: '85vh', objectFit: 'contain' }} />
          <IconButton onClick={prev} sx={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', color: '#fff' }}>
            <ChevronLeft />
          </IconButton>
          <IconButton onClick={next} sx={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', color: '#fff' }}>
            <ChevronRight />
          </IconButton>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
