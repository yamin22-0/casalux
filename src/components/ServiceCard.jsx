import { Card, CardContent, Box, Typography, useTheme } from '@mui/material';

export default function ServiceCard({ icon: Icon, title, description, delay = 0 }) {
  const theme = useTheme();

  return (
    <Card sx={{
      background: theme.palette.background.paper,
      border: `1px solid ${theme.palette.divider}`,
      height: '100%',
      transition: 'all 0.3s ease',
      animationDelay: `${delay}ms`,
      '&:hover': {
        transform: 'translateY(-4px)',
        borderColor: `${theme.palette.gold}50`,
        boxShadow: `0 12px 40px ${theme.palette.gold}10`,
      },
    }}>
      <CardContent sx={{ p: 3.5 }}>
        <Box sx={{
          width: 52, height: 52,
          background: `linear-gradient(135deg, ${theme.palette.gold}20, ${theme.palette.copper}10)`,
          border: `1px solid ${theme.palette.gold}30`,
          borderRadius: 2,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          mb: 2.5,
        }}>
          <Icon size={22} color={theme.palette.gold} strokeWidth={1.5} />
        </Box>
        <Typography variant="h5" sx={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: '1.25rem', fontWeight: 500,
          mb: 1.5, color: theme.palette.text.primary,
        }}>
          {title}
        </Typography>
        <Typography sx={{
          fontSize: '0.875rem',
          color: theme.palette.text.secondary,
          lineHeight: 1.7,
        }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}
