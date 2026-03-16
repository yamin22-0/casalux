import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Typography, Button, Tabs, Tab, useTheme
} from '@mui/material';
import { LayoutDashboard, Calendar, Home, AlertCircle, BarChart2, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Appointments from './Appointments';
import ManageHouses from './ManageHouses';
import IssueManagement from './IssueManagement';
import Analytics from './Analytics';

export default function AdminDashboard() {
  const theme = useTheme();
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  const handleLogout = () => { logout(); navigate('/'); };

  const tabs = [
    { label: 'Analytics', icon: <BarChart2 size={16} /> },
    { label: 'Appointments', icon: <Calendar size={16} /> },
    { label: 'Properties', icon: <Home size={16} /> },
    { label: 'Issues', icon: <AlertCircle size={16} /> },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: isDark ? '#0A0A0A' : '#FAFAF8',}}>
      <Box sx={{ background: isDark ? '#080808' : '#fff', borderBottom: `1px solid ${theme.palette.divider}`, py: 4 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{
                width: 48, height: 48, borderRadius: 1.5,
                background: `linear-gradient(135deg, ${gold}20, ${gold}08)`,
                border: `1px solid ${gold}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <ShieldCheck size={22} color={gold} strokeWidth={1.5} />
              </Box>
              <Box>
                <Typography sx={{ fontSize: '0.65rem', color: gold, letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                  Administration
                </Typography>
                <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '1.75rem' }}>
                  Admin Dashboard
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary, fontSize: '0.8rem' }}>{admin?.name}</Typography>
              </Box>
            </Box>
            <Button startIcon={<LogOut size={16} />} onClick={handleLogout}
              variant="outlined"
              sx={{ borderColor: theme.palette.divider, color: theme.palette.text.secondary, fontSize: '0.8rem',
                '&:hover': { borderColor: 'error.main', color: 'error.main' } }}>
              Sign Out
            </Button>
          </Box>

          <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{
            mt: 4,
            '& .MuiTabs-indicator': { background: gold },
            '& .MuiTab-root': { color: theme.palette.text.secondary, textTransform: 'none', fontSize: '0.875rem', minHeight: 44 },
            '& .Mui-selected': { color: gold },
          }}>
            {tabs.map((t, i) => (
              <Tab key={i} label={t.label} icon={t.icon} iconPosition="start" />
            ))}
          </Tabs>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {tab === 0 && <Analytics />}
        {tab === 1 && <Appointments />}
        {tab === 2 && <ManageHouses />}
        {tab === 3 && <IssueManagement />}
      </Container>
    </Box>
  );
}
