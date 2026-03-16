import { useState, useMemo } from 'react';
import {
  Box, Container, Grid, Typography, TextField, MenuItem,
  InputAdornment, Chip, useTheme
} from '@mui/material';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useHouses } from '../context/HouseContext';
import HouseCard from '../components/HouseCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import Footer from '../components/Footer';

const typeOptions = ['All', 'Penthouse', 'Villa', 'Estate', 'Apartment', 'Chalet'];
const statusOptions = ['All', 'Available', 'Occupied'];
const sortOptions = [
  { value: 'default', label: 'Featured' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
];

export default function HousesPage() {
  const theme = useTheme();
  const { houses, loading } = useHouses();
  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    let res = [...houses];
    if (search) res = res.filter(h =>
      h.title.toLowerCase().includes(search.toLowerCase()) ||
      h.location.toLowerCase().includes(search.toLowerCase())
    );
    if (typeFilter !== 'All') res = res.filter(h => h.type === typeFilter);
    if (statusFilter !== 'All') res = res.filter(h =>
      statusFilter === 'Available' ? h.status === 'available' : h.status === 'unavailable'
    );
    if (sort === 'price_asc') res.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') res.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') res.sort((a, b) => b.rating - a.rating);
    return res;
  }, [houses, search, typeFilter, statusFilter, sort]);

  return (
    <Box sx={{ minHeight: '100vh', background: isDark ? '#0A0A0A' : '#FAFAF8' }}>
      {/* Header */}
      <Box sx={{
        pt: 16, pb: 8,
        background: isDark
          ? 'linear-gradient(180deg, #080808 0%, #0A0A0A 100%)'
          : 'linear-gradient(180deg, #fff 0%, #FAFAF8 100%)',
        borderBottom: `1px solid ${theme.palette.divider}`,
      }}>
        <Container maxWidth="lg">
          <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.15em', textTransform: 'uppercase', mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 24, height: 1, background: gold }} /> Properties
          </Typography>
          <Typography variant="h1" sx={{
            fontFamily: '"Cormorant Garamond", serif', fontWeight: 300,
            fontSize: { xs: '2.5rem', md: '4rem' }, mb: 1.5,
          }}>
            All Properties
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary, fontSize: '1rem' }}>
            {filtered.length} exceptional {filtered.length === 1 ? 'property' : 'properties'} available
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Filters */}
        <Box sx={{
          p: 3, mb: 5, background: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`, borderRadius: 2,
        }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth size="small"
                placeholder="Search by name or location..."
                value={search} onChange={(e) => setSearch(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={16} color={theme.palette.text.secondary} />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            <Grid item xs={12} md={2.5}>
              <TextField select fullWidth size="small" label="Type" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
                {typeOptions.map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} md={2.5}>
              <TextField select fullWidth size="small" label="Status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                {statusOptions.map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
              </TextField>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField select fullWidth size="small" label="Sort By" value={sort} onChange={(e) => setSort(e.target.value)}>
                {sortOptions.map(o => <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>)}
              </TextField>
            </Grid>
          </Grid>

          {/* Active Filters */}
          {(typeFilter !== 'All' || statusFilter !== 'All' || search) && (
            <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap', alignItems: 'center' }}>
              <SlidersHorizontal size={14} color={theme.palette.text.secondary} />
              <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>Active filters:</Typography>
              {search && <Chip label={`"${search}"`} size="small" onDelete={() => setSearch('')} />}
              {typeFilter !== 'All' && <Chip label={typeFilter} size="small" onDelete={() => setTypeFilter('All')} />}
              {statusFilter !== 'All' && <Chip label={statusFilter} size="small" onDelete={() => setStatusFilter('All')} />}
            </Box>
          )}
        </Box>

        {/* Grid */}
        {loading ? (
          <LoadingSkeleton count={6} />
        ) : filtered.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 12 }}>
            <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '2rem', mb: 1, color: theme.palette.text.secondary }}>
              No Properties Found
            </Typography>
            <Typography sx={{ color: theme.palette.text.secondary }}>
              Try adjusting your search criteria
            </Typography>
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filtered.map((h) => (
              <Grid item xs={12} sm={6} md={4} key={h.id}>
                <HouseCard house={h} />
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      <Footer />
    </Box>
  );
}
