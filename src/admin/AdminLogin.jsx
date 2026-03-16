import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Alert, InputAdornment, IconButton, useTheme } from '@mui/material';
import { Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { getAdminByEmail } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { loginAdmin } = useAuth();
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
      const res = await getAdminByEmail(form.email);
      const admin = res.data[0];
      if (!admin || admin.password !== form.password) return setError('Invalid admin credentials.');
      loginAdmin(admin);
      toast.success('Admin access granted.');
      navigate('/admin/dashboard');
    } catch {
      setError('Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: isDark
        ? 'radial-gradient(ellipse at 50% 0%, #1A1200 0%, #080808 60%)'
        : 'radial-gradient(ellipse at 50% 0%, #FFF9F0 0%, #FAFAF8 60%)',
      p: 3,
    }}>
      <Box sx={{ width: '100%', maxWidth: 420 }}>
        {/* Icon */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 4 }}>
          <Box sx={{
            width: 64, height: 64, borderRadius: 2,
            background: `linear-gradient(135deg, ${gold}20, ${gold}08)`,
            border: `1px solid ${gold}30`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <ShieldCheck size={28} color={gold} strokeWidth={1.5} />
          </Box>
        </Box>

        <Typography sx={{ textAlign: 'center', fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', fontWeight: 400, mb: 0.5 }}>
          Admin Portal
        </Typography>
        <Typography sx={{ textAlign: 'center', color: theme.palette.text.secondary, fontSize: '0.875rem', mb: 4 }}>
          CasaLux Platform Administration
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 3, borderRadius: 1 }}>{error}</Alert>}

        <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <TextField label="Admin Email" name="email" type="email" value={form.email} onChange={handle} required fullWidth />
          <TextField
            label="Password" name="password" type={showPw ? 'text' : 'password'}
            value={form.password} onChange={handle} required fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPw(p => !p)} size="small">
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
          <Button type="submit" variant="contained" fullWidth disabled={loading}
            sx={{
              py: 1.5, mt: 0.5,
              background: isDark ? '#1A1A1A' : '#111',
              color: gold, fontSize: '0.875rem', fontWeight: 500,
              border: `1px solid ${gold}30`,
              boxShadow: 'none',
              '&:hover': { background: '#222', boxShadow: `0 4px 20px ${gold}20` },
            }}>
            {loading ? 'Authenticating...' : 'Access Admin Panel'}
          </Button>
        </Box>

        <Box sx={{ mt: 3, p: 2, background: `${gold}08`, border: `1px solid ${gold}15`, borderRadius: 1 }}>
          <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>
            Demo: admin@casalux.com / admin123
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
