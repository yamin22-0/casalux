import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Grid, Typography, Avatar, Button,
  Tabs, Tab, useTheme
} from '@mui/material';
import { Home, Calendar, AlertCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import UserHouses from './UserHouses';
import BookAppointment from './BookAppointment';
import IssueReport from './IssueReport';
import BookingStatus from './BookingStatus';

export default function UserDashboard() {
  const theme = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState(0);
  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  const handleLogout = () => { logout(); navigate('/'); };

  const tabs = [
    { label: 'Properties', icon: <Home size={16} /> },
    { label: 'My Bookings', icon: <Calendar size={16} /> },
    { label: 'Report Issue', icon: <AlertCircle size={16} /> },
  ];

  return (
    <Box sx={{ minHeight: '100vh', background: isDark ? '#0A0A0A' : '#FAFAF8',}}>
      {/* Header */}
      <Box sx={{ background: isDark ? '#080808' : '#fff', borderBottom: `1px solid ${theme.palette.divider}`, py: 4 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
              <Avatar
                src={user?.avatar}
                sx={{ width: 60, height: 60, border: `2px solid ${gold}` }}
              >
                {user?.name?.[0]}
              </Avatar>
              <Box>
                <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 0.25 }}>
                  Client Portal
                </Typography>
                <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '1.75rem' }}>
                  Welcome, {user?.name?.split(' ')[0]}
                </Typography>
                <Typography sx={{ color: theme.palette.text.secondary, fontSize: '0.8rem' }}>{user?.email}</Typography>
              </Box>
            </Box>
            <Button startIcon={<LogOut size={16} />} onClick={handleLogout}
              variant="outlined"
              sx={{
                borderColor: theme.palette.divider,
                color: theme.palette.text.secondary,
                fontSize: '0.8rem',
                '&:hover': { borderColor: 'error.main', color: 'error.main' },
              }}>
              Sign Out
            </Button>
          </Box>

          <Tabs
            value={tab} onChange={(_, v) => setTab(v)}
            sx={{
              mt: 4,
              '& .MuiTabs-indicator': { background: gold },
              '& .MuiTab-root': { color: theme.palette.text.secondary, textTransform: 'none', fontSize: '0.875rem', minHeight: 44 },
              '& .Mui-selected': { color: gold },
            }}
          >
            {tabs.map((t, i) => (
              <Tab key={i} label={t.label} icon={t.icon} iconPosition="start" />
            ))}
          </Tabs>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 5 }}>
        {tab === 0 && <UserHouses />}
        {tab === 1 && <BookingStatus />}
        {tab === 2 && <IssueReport />}
      </Container>
    </Box>
  );
}
