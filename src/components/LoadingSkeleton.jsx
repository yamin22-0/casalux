import { Grid, Card, Skeleton, Box } from '@mui/material';

export default function LoadingSkeleton({ count = 6 }) {
  return (
    <Grid container spacing={3}>
      {Array.from({ length: count }).map((_, i) => (
        <Grid item xs={12} sm={6} lg={4} key={i}>
          <Card sx={{ overflow: 'hidden' }}>
            <Skeleton variant="rectangular" height={220} animation="wave" />
            <Box sx={{ p: 2.5 }}>
              <Skeleton variant="text" width="30%" height={20} sx={{ mb: 1 }} />
              <Skeleton variant="text" width="80%" height={28} sx={{ mb: 1 }} />
              <Skeleton variant="text" width="50%" height={20} sx={{ mb: 2 }} />
              <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <Skeleton variant="text" width={60} />
                <Skeleton variant="text" width={60} />
                <Skeleton variant="text" width={60} />
              </Box>
              <Skeleton variant="rectangular" height={42} sx={{ borderRadius: 1 }} />
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
