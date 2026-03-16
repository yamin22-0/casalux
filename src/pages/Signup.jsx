import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, TextField, Button, Alert,
  InputAdornment, IconButton, useTheme, Paper
} from '@mui/material';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { getUserByEmail, createUser } from '../services/api';

export default function Signup() {
  const theme = useTheme();
  const navigate = useNavigate();
  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    if (form.password.length < 6) return setError('Password must be at least 6 characters.');
    try {
      setLoading(true);
      const existing = await getUserByEmail(form.email);
      if (existing.data.length > 0) return setError('An account with this email already exists.');
      await createUser({
        name: form.name, email: form.email, password: form.password,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=C9A96E&color=fff`,
        createdAt: new Date().toISOString().split('T')[0],
      });
      toast.success('Account created! Please sign in.');
      navigate('/login');
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex',
      background: isDark
        ? 'linear-gradient(135deg, #080808 0%, #0D0D0D 100%)'
        : 'linear-gradient(135deg, #FAFAF8 0%, #F0EDE8 100%)',
    }}>
      {/* Left Image Panel */}
      <Box sx={{
        display: { xs: 'none', md: 'flex' }, flex: 1,
        backgroundImage: 'url(https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=1000&fit=crop)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        position: 'relative',
        '&::after': {
          content: '""', position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)',
        },
      }}>
        <Box sx={{ position: 'relative', zIndex: 1, p: 6, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
          <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2.5rem', fontWeight: 300, color: '#fff', lineHeight: 1.2, mb: 1.5 }}>
            The World's Most<br />Extraordinary<br />Properties Await
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
            Join over 2,400 discerning clients worldwide.
          </Typography>
        </Box>
      </Box>

      {/* Right Form Panel */}
      <Box sx={{ flex: { xs: 1, md: '0 0 480px' }, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 4 }}>
        <Box sx={{ width: '100%', maxWidth: 400 }}>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 6 }}>
            <Box sx={{ width: 34, height: 34, background: `linear-gradient(135deg, ${gold}, #B87333)`, borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography sx={{ color: '#fff', fontFamily: '"Cormorant Garamond"', fontWeight: 700, fontSize: '1.1rem' }}>C</Typography>
            </Box>
            <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 600, fontSize: '1.5rem', letterSpacing: '0.05em' }}>CasaLux</Typography>
          </Box>

          <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', fontWeight: 400, mb: 0.75 }}>
            Create Account
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary, fontSize: '0.875rem', mb: 4 }}>
            Begin your luxury real estate journey today.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 1 }}>{error}</Alert>}

          <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField label="Full Name" name="name" value={form.name} onChange={handle} required fullWidth />
            <TextField label="Email Address" name="email" type="email" value={form.email} onChange={handle} required fullWidth />
            <TextField
              label="Password" name="password" type={showPw ? 'text' : 'password'}
              value={form.password} onChange={handle} required fullWidth
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPw(p => !p)} edge="end" size="small">
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <TextField
              label="Confirm Password" name="confirm" type="password"
              value={form.confirm} onChange={handle} required fullWidth
            />

            <Button type="submit" variant="contained" fullWidth disabled={loading}
              sx={{
                py: 1.5, mt: 0.5,
                background: `linear-gradient(135deg, ${gold}, #B87333)`,
                color: '#fff', fontSize: '0.9rem', fontWeight: 500,
                boxShadow: 'none',
                '&:hover': { boxShadow: `0 8px 24px ${gold}40` },
              }}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Button>
          </Box>

          <Typography sx={{ textAlign: 'center', mt: 3, fontSize: '0.875rem', color: theme.palette.text.secondary }}>
            Already have an account?{' '}
            <Link to="/login" style={{ color: gold, textDecoration: 'none', fontWeight: 500 }}>
              Sign In
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
