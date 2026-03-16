import { useState, useEffect } from 'react';
import {
  Box, Typography, TextField, Button, Alert, MenuItem,
  Grid, Card, CardContent, Chip, Divider, useTheme
} from '@mui/material';
import { toast } from 'react-hot-toast';
import { createIssue, getIssuesByUser } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useHouses } from '../context/HouseContext';
import { formatDate } from '../utils/dateHelpers';

export default function IssueReport() {
  const theme = useTheme();
  const { user } = useAuth();
  const { houses } = useHouses();
  const gold = theme.palette.gold;

  const [form, setForm] = useState({ houseId: '', description: '' });
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getIssuesByUser(user.id).then(r => setIssues(r.data));
  }, [user.id]);

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.houseId || !form.description) return setError('Please fill all fields.');
    try {
      setLoading(true);
      const house = houses.find(h => h.id === form.houseId);
      const newIssue = {
        userId: user.id, userName: user.name,
        houseId: form.houseId, houseName: house?.title || 'Unknown',
        description: form.description,
        status: 'pending',
        createdAt: new Date().toISOString().split('T')[0],
      };
      const res = await createIssue(newIssue);
      setIssues(prev => [res.data, ...prev]);
      setForm({ houseId: '', description: '' });
      toast.success('Issue reported successfully!');
    } catch {
      setError('Failed to submit issue. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const statusColor = (s) => s === 'resolved' ? '#22c55e' : s === 'in_progress' ? '#eab308' : '#94a3b8';

  return (
    <Grid container spacing={4}>
      {/* Form */}
      <Grid item xs={12} md={5}>
        <Box sx={{ p: 3.5, background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
          <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>
            Support
          </Typography>
          <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '1.75rem', mb: 0.5 }}>
            Report an Issue
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary, fontSize: '0.875rem', mb: 3 }}>
            Our maintenance team will respond within 2 hours.
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2.5, borderRadius: 1 }}>{error}</Alert>}

          <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField
              select fullWidth label="Property"
              name="houseId" value={form.houseId} onChange={handle} required
            >
              {houses.map(h => <MenuItem key={h.id} value={h.id}>{h.title}</MenuItem>)}
            </TextField>
            <TextField
              fullWidth multiline rows={4}
              label="Issue Description"
              name="description" value={form.description} onChange={handle} required
              placeholder="Describe the issue in detail..."
            />
            <Button type="submit" variant="contained" fullWidth disabled={loading}
              sx={{
                py: 1.5,
                background: `linear-gradient(135deg, ${gold}, #B87333)`,
                color: '#fff', boxShadow: 'none',
                '&:hover': { boxShadow: `0 8px 24px ${gold}40` },
              }}>
              {loading ? 'Submitting...' : 'Submit Report'}
            </Button>
          </Box>
        </Box>
      </Grid>

      {/* Issues List */}
      <Grid item xs={12} md={7}>
        <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 2 }}>
          Your Reports
        </Typography>

        {issues.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8, background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
            <Typography sx={{ color: theme.palette.text.secondary }}>No issues reported yet.</Typography>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {issues.map((issue) => (
              <Card key={issue.id} sx={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}` }}>
                <CardContent sx={{ p: 2.5 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1.5 }}>
                    <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.1rem', fontWeight: 500 }}>
                      {issue.houseName}
                    </Typography>
                    <Chip
                      label={issue.status === 'in_progress' ? 'In Progress' : issue.status.charAt(0).toUpperCase() + issue.status.slice(1)}
                      size="small"
                      sx={{ fontSize: '0.7rem', fontWeight: 600, color: statusColor(issue.status), background: `${statusColor(issue.status)}18`, border: `1px solid ${statusColor(issue.status)}30` }}
                    />
                  </Box>
                  <Typography sx={{ fontSize: '0.875rem', color: theme.palette.text.secondary, lineHeight: 1.7, mb: 2 }}>
                    {issue.description}
                  </Typography>
                  <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>
                    Submitted {formatDate(issue.createdAt)}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Grid>
    </Grid>
  );
}
