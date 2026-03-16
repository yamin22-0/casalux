import { useState } from 'react';
import { Box, TextField, Button, Typography, Alert, useTheme } from '@mui/material';
import { toast } from 'react-hot-toast';
import { createBooking, updateHouse } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { isWithinOneMonth, getTodayStr } from '../utils/dateHelpers';

export default function BookingForm({ house, onSuccess }) {
  const theme = useTheme();
  const { user } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    checkIn: '',
    checkOut: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.checkIn || !form.checkOut) return setError('Please select check-in and check-out dates.');
    if (form.checkIn >= form.checkOut) return setError('Check-out must be after check-in.');
    if (!isWithinOneMonth(form.checkIn, form.checkOut)) return setError('Maximum stay is 1 month.');

    try {
      setLoading(true);
      const booking = {
        userId: user.id,
        houseId: house.id,
        houseName: house.title,
        userName: form.name,
        userEmail: form.email,
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        status: 'pending',
        totalPrice: house.price,
        createdAt: new Date().toISOString().split('T')[0],
      };
      await createBooking(booking);
      await updateHouse(house.id, { ...house, status: 'unavailable' });
      toast.success('Booking request submitted!');
      onSuccess?.();
    } catch {
      setError('Failed to submit booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      <Typography variant="h4" sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.6rem', mb: 0.5 }}>
        Book This Property
      </Typography>

      {error && <Alert severity="error" sx={{ borderRadius: 1 }}>{error}</Alert>}

      <TextField label="Full Name" name="name" value={form.name} onChange={handle} required fullWidth
        InputLabelProps={{ sx: { fontSize: '0.875rem' } }} />
      <TextField label="Email Address" name="email" type="email" value={form.email} onChange={handle} required fullWidth
        InputLabelProps={{ sx: { fontSize: '0.875rem' } }} />
      <TextField label="Check-in Date" name="checkIn" type="date" value={form.checkIn} onChange={handle} required fullWidth
        InputLabelProps={{ shrink: true, sx: { fontSize: '0.875rem' } }}
        inputProps={{ min: getTodayStr() }} />
      <TextField label="Check-out Date" name="checkOut" type="date" value={form.checkOut} onChange={handle} required fullWidth
        InputLabelProps={{ shrink: true, sx: { fontSize: '0.875rem' } }}
        inputProps={{ min: form.checkIn || getTodayStr() }} />

      <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>
        Maximum stay: 1 month. Monthly rate: ${house.price?.toLocaleString()}
      </Typography>

      <Button type="submit" variant="contained" disabled={loading} fullWidth
        sx={{
          py: 1.5,
          background: `linear-gradient(135deg, ${theme.palette.gold}, ${theme.palette.copper})`,
          color: '#fff', fontSize: '0.9rem', fontWeight: 500,
          boxShadow: 'none',
          '&:hover': { boxShadow: `0 8px 24px ${theme.palette.gold}40` },
        }}>
        {loading ? 'Submitting...' : 'Request Booking'}
      </Button>
    </Box>
  );
}
