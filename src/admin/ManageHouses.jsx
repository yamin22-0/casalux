import { useState } from 'react';
import {
  Box, Typography, Grid, Card, CardContent, Button, Dialog, DialogContent,
  TextField, MenuItem, IconButton, Alert, useTheme, Divider, CardMedia, Chip
} from '@mui/material';
import { Plus, Edit2, Trash2, X, MapPin } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { createHouse, updateHouse, deleteHouse } from '../services/api';
import { useHouses } from '../context/HouseContext';
import StatusBadge from '../components/StatusBadge';
import { formatCurrency } from '../utils/dateHelpers';

const empty = {
  title: '', location: '', price: '', priceType: 'month',
  type: 'Apartment', status: 'available', bedrooms: '', bathrooms: '',
  area: '', rating: '4.5', description: '',
  images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=500&fit=crop'],
  amenities: [],
};

export default function ManageHouses() {
  const theme = useTheme();
  const { houses, refreshHouses } = useHouses();
  const gold = theme.palette.gold;

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const openCreate = () => { setEditing(null); setForm(empty); setError(''); setDialogOpen(true); };
  const openEdit = (h) => { setEditing(h); setForm({ ...h, price: String(h.price), bedrooms: String(h.bedrooms), bathrooms: String(h.bathrooms), area: String(h.area), rating: String(h.rating) }); setError(''); setDialogOpen(true); };

  const handle = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const payload = {
      ...form,
      price: Number(form.price),
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      area: Number(form.area),
      rating: Number(form.rating),
      createdAt: editing?.createdAt || new Date().toISOString().split('T')[0],
    };
    try {
      setLoading(true);
      if (editing) {
        await updateHouse(editing.id, payload);
        toast.success('Property updated!');
      } else {
        await createHouse(payload);
        toast.success('Property added!');
      }
      await refreshHouses();
      setDialogOpen(false);
    } catch {
      setError('Operation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const remove = async (house) => {
    if (!window.confirm(`Delete "${house.title}"? This cannot be undone.`)) return;
    try {
      await deleteHouse(house.id);
      await refreshHouses();
      toast.success('Property removed.');
    } catch {
      toast.error('Delete failed.');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4, flexWrap: 'wrap', gap: 2 }}>
        <Box>
          <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 1 }}>Management</Typography>
          <Typography variant="h3" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, fontSize: '2rem' }}>
            Properties ({houses.length})
          </Typography>
        </Box>
        <Button
          variant="contained" startIcon={<Plus size={16} />} onClick={openCreate}
          sx={{ background: `linear-gradient(135deg, ${gold}, #B87333)`, color: '#fff', boxShadow: 'none',
            '&:hover': { boxShadow: `0 4px 20px ${gold}40` }, px: 3, py: 1.25 }}>
          Add Property
        </Button>
      </Box>

      <Grid container spacing={3}>
        {houses.map((h) => (
          <Grid item xs={12} sm={6} lg={4} key={h.id}>
            <Card sx={{ background: theme.palette.background.paper, border: `1px solid ${theme.palette.divider}`, overflow: 'hidden',
              transition: 'box-shadow 0.2s', '&:hover': { boxShadow: `0 8px 32px rgba(0,0,0,0.12)` } }}>
              <Box sx={{ position: 'relative', height: 180 }}>
                <CardMedia component="img" image={h.images[0]} alt={h.title} sx={{ height: '100%', objectFit: 'cover' }} />
                <Box sx={{ position: 'absolute', top: 10, right: 10, display: 'flex', gap: 0.75 }}>
                  <IconButton size="small" onClick={() => openEdit(h)}
                    sx={{ background: 'rgba(0,0,0,0.6)', color: '#fff', p: 0.75, '&:hover': { background: gold } }}>
                    <Edit2 size={13} />
                  </IconButton>
                  <IconButton size="small" onClick={() => remove(h)}
                    sx={{ background: 'rgba(0,0,0,0.6)', color: '#fff', p: 0.75, '&:hover': { background: '#ef4444' } }}>
                    <Trash2 size={13} />
                  </IconButton>
                </Box>
                <Box sx={{ position: 'absolute', bottom: 10, left: 10 }}><StatusBadge status={h.status} /></Box>
              </Box>
              <CardContent sx={{ p: 2.5 }}>
                <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.1rem', fontWeight: 500, mb: 0.5 }}>{h.title}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1 }}>
                  <MapPin size={12} color={theme.palette.text.secondary} />
                  <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>{h.location}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography sx={{ color: gold, fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem', fontWeight: 600 }}>
                    {formatCurrency(h.price)}/mo
                  </Typography>
                  <Chip label={h.type} size="small" sx={{ fontSize: '0.7rem', background: `${gold}15`, color: gold }} />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth
        PaperProps={{ sx: { background: theme.palette.background.paper, borderRadius: 2 } }}>
        <DialogContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h5" sx={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.5rem' }}>
              {editing ? 'Edit Property' : 'Add Property'}
            </Typography>
            <IconButton onClick={() => setDialogOpen(false)} size="small"><X size={18} /></IconButton>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 2.5 }}>{error}</Alert>}

          <Box component="form" onSubmit={submit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField label="Title" name="title" value={form.title} onChange={handle} required fullWidth size="small" />
            <TextField label="Location" name="location" value={form.location} onChange={handle} required fullWidth size="small" />
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label="Monthly Price ($)" name="price" type="number" value={form.price} onChange={handle} required fullWidth size="small" />
              </Grid>
              <Grid item xs={6}>
                <TextField select label="Type" name="type" value={form.type} onChange={handle} fullWidth size="small">
                  {['Apartment','Penthouse','Villa','Estate','Chalet'].map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={4}>
                <TextField label="Bedrooms" name="bedrooms" type="number" value={form.bedrooms} onChange={handle} required fullWidth size="small" />
              </Grid>
              <Grid item xs={4}>
                <TextField label="Bathrooms" name="bathrooms" type="number" value={form.bathrooms} onChange={handle} required fullWidth size="small" />
              </Grid>
              <Grid item xs={4}>
                <TextField label="Area (ft²)" name="area" type="number" value={form.area} onChange={handle} required fullWidth size="small" />
              </Grid>
            </Grid>
            <TextField select label="Status" name="status" value={form.status} onChange={handle} fullWidth size="small">
              <MenuItem value="available">Available</MenuItem>
              <MenuItem value="unavailable">Unavailable</MenuItem>
            </TextField>
            <TextField label="Description" name="description" value={form.description} onChange={handle} multiline rows={3} fullWidth size="small" />
            <TextField label="Image URL" name="images" value={form.images[0]} onChange={(e) => setForm(p => ({ ...p, images: [e.target.value] }))} fullWidth size="small" />

            <Button type="submit" variant="contained" disabled={loading} fullWidth
              sx={{ py: 1.5, background: `linear-gradient(135deg, ${gold}, #B87333)`, color: '#fff', boxShadow: 'none',
                '&:hover': { boxShadow: `0 4px 20px ${gold}40` } }}>
              {loading ? 'Saving...' : editing ? 'Save Changes' : 'Add Property'}
            </Button>
          </Box>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
