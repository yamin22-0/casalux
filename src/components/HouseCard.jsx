import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardMedia, CardContent, Box, Typography, Button, IconButton, useTheme, Rating } from '@mui/material';
import { MapPin, Bed, Bath, Square, ChevronLeft, ChevronRight } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatCurrency } from '../utils/dateHelpers';

export default function HouseCard({ house }) {
  const theme = useTheme();
  const navigate = useNavigate();
  const [imgIdx, setImgIdx] = useState(0);

  const prevImg = (e) => {
    e.stopPropagation();
    setImgIdx((p) => (p === 0 ? house.images.length - 1 : p - 1));
  };
  const nextImg = (e) => {
    e.stopPropagation();
    setImgIdx((p) => (p === house.images.length - 1 ? 0 : p + 1));
  };

  return (
    <Card
      sx={{
        overflow: 'hidden',
        background: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        transition: 'all 0.35s ease',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-6px)',
          boxShadow: theme.palette.mode === 'dark'
            ? '0 20px 60px rgba(0,0,0,0.6)'
            : '0 20px 60px rgba(0,0,0,0.12)',
        },
      }}
      onClick={() => navigate(`/houses/${house.id}`)}
    >
      {/* Image Slider */}
      <Box sx={{ position: 'relative', overflow: 'hidden', height: 220 }}>
        <CardMedia
          component="img"
          image={house.images[imgIdx]}
          alt={house.title}
          sx={{ height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
        />

        {/* Arrows */}
        {house.images.length > 1 && (
          <>
            <IconButton onClick={prevImg} size="small" sx={{
              position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(0,0,0,0.5)', color: '#fff', p: 0.5,
              '&:hover': { background: 'rgba(0,0,0,0.75)' },
            }}><ChevronLeft size={16} /></IconButton>
            <IconButton onClick={nextImg} size="small" sx={{
              position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(0,0,0,0.5)', color: '#fff', p: 0.5,
              '&:hover': { background: 'rgba(0,0,0,0.75)' },
            }}><ChevronRight size={16} /></IconButton>
          </>
        )}

        {/* Dots */}
        <Box sx={{ position: 'absolute', bottom: 8, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 0.5 }}>
          {house.images.map((_, i) => (
            <Box key={i} sx={{
              width: 5, height: 5, borderRadius: '50%',
              background: i === imgIdx ? '#fff' : 'rgba(255,255,255,0.5)',
              transition: 'all 0.2s',
            }} />
          ))}
        </Box>

        {/* Type badge */}
        <Box sx={{
          position: 'absolute', top: 12, left: 12,
          px: 1.5, py: 0.4, borderRadius: 1,
          background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)',
        }}>
          <Typography sx={{ color: '#fff', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            {house.type}
          </Typography>
        </Box>

        {/* Status */}
        <Box sx={{ position: 'absolute', top: 12, right: 12 }}>
          <StatusBadge status={house.status} />
        </Box>
      </Box>

      <CardContent sx={{ p: 2.5 }}>
        {/* Price */}
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5, mb: 0.75 }}>
          <Typography sx={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: '1.5rem', fontWeight: 600,
            color: theme.palette.gold,
          }}>
            {formatCurrency(house.price)}
          </Typography>
          <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>
            /{house.priceType}
          </Typography>
        </Box>

        {/* Title */}
        <Typography variant="h5" sx={{
          fontFamily: '"Cormorant Garamond", serif',
          fontSize: '1.15rem', fontWeight: 500, mb: 0.75,
          color: theme.palette.text.primary,
          lineHeight: 1.3,
        }}>
          {house.title}
        </Typography>

        {/* Location */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 1.5 }}>
          <MapPin size={13} color={theme.palette.text.secondary} />
          <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary }}>
            {house.location}
          </Typography>
        </Box>

        {/* Specs */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          {[
            { icon: <Bed size={13} />, val: `${house.bedrooms} bed` },
            { icon: <Bath size={13} />, val: `${house.bathrooms} bath` },
            { icon: <Square size={13} />, val: `${house.area} ft²` },
          ].map((s, i) => (
            <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Box sx={{ color: theme.palette.text.secondary }}>{s.icon}</Box>
              <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>{s.val}</Typography>
            </Box>
          ))}
        </Box>

        {/* Rating */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Rating value={house.rating} precision={0.1} size="small" readOnly
              sx={{ '& .MuiRating-iconFilled': { color: theme.palette.gold } }} />
            <Typography sx={{ fontSize: '0.75rem', color: theme.palette.text.secondary }}>
              {house.rating}
            </Typography>
          </Box>
        </Box>

        <Button
          variant="outlined"
          fullWidth
          sx={{
            borderColor: theme.palette.divider,
            color: theme.palette.text.primary,
            fontSize: '0.8rem',
            py: 1,
            letterSpacing: '0.05em',
            '&:hover': {
              borderColor: theme.palette.gold,
              color: theme.palette.gold,
              background: `${theme.palette.gold}08`,
            },
          }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
}
