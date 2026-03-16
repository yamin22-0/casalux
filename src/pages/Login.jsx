import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box, Typography, TextField, Button, Alert,
  InputAdornment, IconButton, useTheme
} from '@mui/material';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { getUserByEmail } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      const res = await getUserByEmail(form.email);
      const user = res.data[0];
      if (!user || user.password !== form.password) return setError('Invalid email or password.');
      loginUser(user);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate('/dashboard');
    } catch {
      setError('Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex',
      background: isDark ? '#080808' : '#FAFAF8',
    }}>
      {/* Left Image */}
      <Box sx={{
        display: { xs: 'none', md: 'flex' }, flex: 1,
        backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=1000&fit=crop)',
        backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative',
        '&::after': { content: '""', position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' },
      }}>
        <Box sx={{ position: 'relative', zIndex: 1, p: 6, alignSelf: 'flex-end' }}>
          <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', fontWeight: 300, color: '#fff', lineHeight: 1.3, mb: 1 }}>
            Your Gateway to<br />Exceptional Living
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.875rem' }}>
            CasaLux — Where Luxury Meets Simplicity
          </Typography>
        </Box>
      </Box>

      {/* Right Panel */}
      <Box sx={{ flex: { xs: 1, md: '0 0 480px' }, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 4 }}>
        <Box sx={{ width: '100%', maxWidth: 400 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 6 }}>
            <Box sx={{ width: 34, height: 34, background: `linear-gradient(135deg, ${gold}, #B87333)`, borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Typography sx={{ color: '#fff', fontFamily: '"Cormorant Garamond"', fontWeight: 700, fontSize: '1.1rem' }}>C</Typography>
            </Box>
            <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 600, fontSize: '1.5rem', letterSpacing: '0.05em' }}>CasaLux</Typography>
          </Box>

          <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', fontWeight: 400, mb: 0.75 }}>
            Welcome Back
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary, fontSize: '0.875rem', mb: 4 }}>
            Sign in to access your luxury portfolio.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 1 }}>{error}</Alert>}

          <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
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

            <Button type="submit" variant="contained" fullWidth disabled={loading}
              sx={{
                py: 1.5, mt: 0.5,
                background: `linear-gradient(135deg, ${gold}, #B87333)`,
                color: '#fff', fontSize: '0.9rem', fontWeight: 500,
                boxShadow: 'none',
                '&:hover': { boxShadow: `0 8px 24px ${gold}40` },
              }}>
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
          </Box>

          <Typography sx={{ textAlign: 'center', mt: 3, fontSize: '0.875rem', color: theme.palette.text.secondary }}>
            Don't have an account?{' '}
            <Link to="/signup" style={{ color: gold, textDecoration: 'none', fontWeight: 500 }}>
              Join CasaLux
            </Link>
          </Typography>

          <Box sx={{ mt: 4, p: 2, background: `${gold}10`, border: `1px solid ${gold}20`, borderRadius: 1 }}>
            <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary, mb: 0.5 }}>Demo credentials:</Typography>
            <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>
              Email: alex@example.com | Password: password123
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
