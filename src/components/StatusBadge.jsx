import { Box, Typography, useTheme } from '@mui/material';
import { CheckCircle2, Clock } from 'lucide-react';

export default function StatusBadge({ status }) {
  const theme = useTheme();
  const available = status === 'available';

  return (
    <Box sx={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 0.75,
      px: 1.5, py: 0.5,
      borderRadius: 20,
      background: available ? 'rgba(34,197,94,0.12)' : 'rgba(234,179,8,0.12)',
      border: `1px solid ${available ? 'rgba(34,197,94,0.3)' : 'rgba(234,179,8,0.3)'}`,
    }}>
      {available
        ? <CheckCircle2 size={13} color="#22c55e" />
        : <Clock size={13} color="#eab308" />}
      <Typography sx={{
        fontSize: '0.7rem',
        fontWeight: 600,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        color: available ? '#22c55e' : '#eab308',
      }}>
        {available ? 'Available' : 'Occupied'}
      </Typography>
    </Box>
  );
}
