import { Grid, Typography, Box, useTheme } from '@mui/material';
import { useHouses } from '../context/HouseContext';
import HouseCard from '../components/HouseCard';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function UserHouses() {
  const { houses, loading } = useHouses();
  const theme = useTheme();
  const gold = theme.palette.gold;

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>
          Browse
        </Typography>
        <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '2rem' }}>
          Available Properties
        </Typography>
        <Typography sx={{ color: theme.palette.text.secondary, mt: 0.5 }}>
          Select a property to view details or initiate a booking.
        </Typography>
      </Box>

      {loading ? (
        <LoadingSkeleton count={6} />
      ) : (
        <Grid container spacing={3}>
          {houses.map((h) => (
            <Grid item xs={12} sm={6} lg={4} key={h.id}>
              <HouseCard house={h} />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  );
}
