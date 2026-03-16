import { useEffect, useState } from 'react';
import { Grid, Box, Typography, Card, CardContent, useTheme } from '@mui/material';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { getBookings, getHouses, getIssues } from '../services/api';
import { Home, Calendar, AlertTriangle, TrendingUp } from 'lucide-react';

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function Analytics() {
  const theme = useTheme();
  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  const [bookings, setBookings] = useState([]);
  const [houses, setHouses] = useState([]);
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    Promise.all([getBookings(), getHouses(), getIssues()]).then(([b, h, i]) => {
      setBookings(b.data); setHouses(h.data); setIssues(i.data);
    });
  }, []);

  // Monthly bookings data
  const monthlyData = monthNames.map((month, i) => ({
    month,
    bookings: bookings.filter(b => new Date(b.createdAt).getMonth() === i).length,
  }));

  // Pie data
  const available = houses.filter(h => h.status === 'available').length;
  const occupied = houses.filter(h => h.status === 'unavailable').length;
  const pieData = [
    { name: 'Available', value: available },
    { name: 'Occupied', value: occupied },
  ];
  const PIE_COLORS = [gold, '#B87333'];

  const statCards = [
    { icon: Home, label: 'Total Properties', value: houses.length, color: gold },
    { icon: Calendar, label: 'Active Bookings', value: bookings.filter(b => b.status === 'confirmed').length, color: '#22c55e' },
    { icon: TrendingUp, label: 'Available Now', value: available, color: '#6366f1' },
    { icon: AlertTriangle, label: 'Open Issues', value: issues.filter(i => i.status === 'pending').length, color: '#eab308' },
  ];

  const tooltipStyle = {
    contentStyle: {
      background: isDark ? '#1A1A1A' : '#fff',
      border: `1px solid ${isDark ? '#333' : '#e5e7eb'}`,
      borderRadius: 6, fontSize: 12,
    },
    labelStyle: { color: theme.palette.text.primary },
  };

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>
          Overview
        </Typography>
        <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '2rem' }}>
          Platform Analytics
        </Typography>
      </Box>

      {/* Stat Cards */}
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {statCards.map((s, i) => (
          <Grid item xs={6} md={3} key={i}>
            <Card sx={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, overflow: 'hidden' }}>
              <Box sx={{ height: 3, background: s.color }} />
              <CardContent sx={{ p: 2.5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                  <Box sx={{
                    p: 1.25, borderRadius: 1.5,
                    background: `${s.color}15`, border: `1px solid ${s.color}25`,
                  }}>
                    <s.icon size={18} color={s.color} strokeWidth={1.5} />
                  </Box>
                </Box>
                <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2.5rem', fontWeight: 300, lineHeight: 1, color: s.color }}>
                  {s.value}
                </Typography>
                <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary, mt: 0.75, letterSpacing: '0.03em' }}>
                  {s.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        {/* Bar Chart */}
        <Grid item xs={12} md={8}>
          <Card sx={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, p: 3 }}>
            <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.25rem', fontWeight: 500, mb: 3 }}>
              Monthly Bookings
            </Typography>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#222' : '#f0f0f0'} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: theme.palette.text.secondary }} />
                <YAxis tick={{ fontSize: 11, fill: theme.palette.text.secondary }} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="bookings" fill={gold} radius={[3, 3, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>

        {/* Pie Chart */}
        <Grid item xs={12} md={4}>
          <Card sx={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, p: 3, height: '100%' }}>
            <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.25rem', fontWeight: 500, mb: 3 }}>
              Property Status
            </Typography>
            {houses.length === 0 ? (
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 250 }}>
                <Typography sx={{ color: theme.palette.text.secondary }}>No data</Typography>
              </Box>
            ) : (
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={pieData} cx="50%" cy="45%" innerRadius={60} outerRadius={95} paddingAngle={3} dataKey="value">
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i]} />
                    ))}
                  </Pie>
                  <Legend
                    formatter={(value) => <span style={{ fontSize: 12, color: theme.palette.text.secondary }}>{value}</span>}
                  />
                  <Tooltip {...tooltipStyle} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
