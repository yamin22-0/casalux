import { useEffect, useState } from 'react';
import {
  Box, Typography, Card, CardContent, Button, Grid,
  Chip, useTheme, Divider
} from '@mui/material';
import { toast } from 'react-hot-toast';
import { getIssues, updateIssue } from '../services/api';
import { formatDate } from '../utils/dateHelpers';
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';

export default function IssueManagement() {
  const theme = useTheme();
  const gold = theme.palette.gold;
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getIssues().then(r => { setIssues(r.data); setLoading(false); });
  }, []);

  const resolve = async (issue) => {
    try {
      await updateIssue(issue.id, { ...issue, status: 'resolved' });
      setIssues(prev => prev.map(i => i.id === issue.id ? { ...i, status: 'resolved' } : i));
      toast.success('Issue marked as resolved.');
    } catch {
      toast.error('Failed to update issue.');
    }
  };

  const setInProgress = async (issue) => {
    try {
      await updateIssue(issue.id, { ...issue, status: 'in_progress' });
      setIssues(prev => prev.map(i => i.id === issue.id ? { ...i, status: 'in_progress' } : i));
      toast.success('Issue marked as in progress.');
    } catch {
      toast.error('Failed to update issue.');
    }
  };

  const statusInfo = {
    pending: { label: 'Pending', color: '#94a3b8', bg: 'rgba(148,163,184,0.12)', icon: Clock },
    in_progress: { label: 'In Progress', color: '#eab308', bg: 'rgba(234,179,8,0.12)', icon: AlertCircle },
    resolved: { label: 'Resolved', color: '#22c55e', bg: 'rgba(34,197,94,0.12)', icon: CheckCircle2 },
  };

  if (loading) return <Typography sx={{ color: theme.palette.text.secondary }}>Loading issues...</Typography>;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>Support</Typography>
        <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '2rem' }}>
          Issue Management
        </Typography>
        <Typography sx={{ color: theme.palette.text.secondary, mt: 0.5 }}>
          {issues.filter(i => i.status === 'pending').length} pending, {issues.filter(i => i.status === 'in_progress').length} in progress
        </Typography>
      </Box>

      {issues.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 10, background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, borderRadius: 2 }}>
          <CheckCircle2 size={40} color="#22c55e" style={{ marginBottom: 12 }} />
          <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.5rem', mb: 0.5 }}>All Clear</Typography>
          <Typography sx={{ color: theme.palette.text.secondary }}>No reported issues at this time.</Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {issues.map((issue) => {
            const si = statusInfo[issue.status] || statusInfo.pending;
            const StatusIcon = si.icon;
            return (
              <Grid item xs={12} md={6} key={issue.id}>
                <Card sx={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, overflow: 'hidden' }}>
                  <Box sx={{ height: 3, background: si.color }} />
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, gap: 1 }}>
                      <Box>
                        <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.15rem', fontWeight: 500 }}>
                          {issue.houseName}
                        </Typography>
                        <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary, mt: 0.25 }}>
                          Reported by: {issue.userName}
                        </Typography>
                      </Box>
                      <Chip
                        icon={<StatusIcon size={12} />}
                        label={si.label} size="small"
                        sx={{ background: si.bg, color: si.color, fontSize: '0.7rem', fontWeight: 600, border: `1px solid ${si.color}30` }}
                      />
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <Typography sx={{ fontSize: '0.875rem', color: theme.palette.text.secondary, lineHeight: 1.7, mb: 2.5 }}>
                      {issue.description}
                    </Typography>

                    <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary, mb: 2 }}>
                      Submitted: {formatDate(issue.createdAt)}
                    </Typography>

                    {issue.status !== 'resolved' && (
                      <Box sx={{ display: 'flex', gap: 1.5 }}>
                        {issue.status === 'pending' && (
                          <Button size="small" variant="outlined" fullWidth
                            onClick={() => setInProgress(issue)}
                            sx={{ fontSize: '0.78rem', borderColor: '#eab30840', color: '#eab308',
                              '&:hover': { borderColor: '#eab308', background: '#eab30810' } }}>
                            Start Work
                          </Button>
                        )}
                        <Button size="small" variant="outlined" fullWidth
                          onClick={() => resolve(issue)}
                          sx={{ fontSize: '0.78rem', borderColor: 'rgba(34,197,94,0.3)', color: '#22c55e',
                            '&:hover': { borderColor: '#22c55e', background: 'rgba(34,197,94,0.1)' } }}>
                          Mark Resolved
                        </Button>
                      </Box>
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
