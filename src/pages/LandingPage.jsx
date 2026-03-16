import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Container, Grid, Typography, Button, TextField, MenuItem,
  useTheme, Avatar, Paper, Divider
} from '@mui/material';
import { ArrowRight, Star, Shield, Wrench, MapPin, TrendingUp, Users, Award, Home } from 'lucide-react';
import { useHouses } from '../context/HouseContext';
import HouseCard from '../components/HouseCard';
import ServiceCard from '../components/ServiceCard';
import Footer from '../components/Footer';

const testimonials = [
  {
    quote: "CasaLux transformed how we think about luxury living. Finding our penthouse in Manhattan was effortless — the team anticipated our every need.",
    name: "Victoria Ashworth", role: "Investment Banker, New York",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face"
  },
  {
    quote: "The level of curation on this platform is unmatched. Every property has been vetted to the highest standard. Worth every penny.",
    name: "Sebastian Montague", role: "Tech Entrepreneur, San Francisco",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face"
  },
  {
    quote: "I've used every luxury rental platform and nothing comes close to CasaLux. The Malibu villa exceeded all expectations.",
    name: "Isabella Laurent", role: "Creative Director, Los Angeles",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face"
  }
];

const stats = [
  { value: "500+", label: "Properties Curated" },
  { value: "150+", label: "Cities Worldwide" },
  { value: "98%", label: "Satisfaction Rate" },
  { value: "2,400+", label: "Client Reviews" },
];

const services = [
  { icon: Home, title: "Luxury Residences", description: "Hand-curated collection of the world's most extraordinary properties, from Manhattan penthouses to Malibu estates." },
  { icon: Shield, title: "Secure Booking", description: "Bank-grade security protocols and verified identity checks ensure every transaction is completely protected." },
  { icon: Wrench, title: "24/7 Concierge", description: "Round-the-clock dedicated support team ready to assist with any property need or special request." },
  { icon: MapPin, title: "Prime Locations", description: "Exclusive access to properties in the world's most coveted addresses across 150+ premier cities." },
  { icon: TrendingUp, title: "Investment Advisory", description: "Expert guidance on luxury real estate as a wealth-building asset class, backed by market intelligence." },
  { icon: Award, title: "White-Glove Service", description: "From first inquiry to move-in day, our dedicated specialists ensure a seamless, premium experience." },
];

const propertyTypes = ['Penthouse', 'Villa', 'Estate', 'Apartment', 'Chalet', 'Any'];
const locations = ['New York', 'Los Angeles', 'Miami', 'Aspen', 'Any'];
const priceRanges = ['Under $5K/mo', '$5K–$10K/mo', '$10K–$20K/mo', '$20K+/mo', 'Any'];

export default function LandingPage() {
  const theme = useTheme();
  const navigate = useNavigate();
  const { houses, loading } = useHouses();
  const [search, setSearch] = useState({ type: '', location: '', price: '' });
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const featured = houses.slice(0, 3);

  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box>
      {/* ─── HERO ─── */}
      <Box sx={{
        position: 'relative', minHeight: '100vh',
        display: 'flex', alignItems: 'center',
        overflow: 'hidden',
      }}>
        {/* Background Image */}
        <Box sx={{
          position: 'absolute', inset: 0,
          backgroundImage: 'url(https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&h=900&fit=crop)',
          backgroundSize: 'cover', backgroundPosition: 'center',
          '&::after': {
            content: '""', position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.15) 100%)',
          }
        }} />

        {/* Decorative lines */}
        <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <Box sx={{ position: 'absolute', top: '20%', right: '8%', width: 1, height: '60%', background: 'linear-gradient(to bottom, transparent, rgba(201,169,110,0.3), transparent)' }} />
          <Box sx={{ position: 'absolute', bottom: '10%', left: '8%', width: '40%', height: 1, background: 'linear-gradient(to right, transparent, rgba(201,169,110,0.3), transparent)' }} />
        </Box>

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, pt: 12 }}>
          <Box sx={{ maxWidth: 680 }}>
            <Typography sx={{
              fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase',
              color: gold, mb: 3, display: 'flex', alignItems: 'center', gap: 1.5,
            }}>
              <Box sx={{ width: 32, height: 1, background: gold }} />
              Premium Real Estate
            </Typography>

            <Typography variant="h1" sx={{
              fontSize: { xs: '3rem', md: '5rem', lg: '6rem' },
              fontWeight: 300, color: '#fff', lineHeight: 1.05, mb: 3,
              textShadow: '0 2px 40px rgba(0,0,0,0.3)',
            }}>
              Build Your Future,<br />
              <Box component="span" sx={{ fontStyle: 'italic', color: gold }}>One Property</Box>
              <br />at a Time
            </Typography>

            <Typography sx={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.7)', mb: 5, lineHeight: 1.8, maxWidth: 520 }}>
              CasaLux curates the world's most extraordinary properties for those who demand only the finest in luxury living.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="contained" size="large"
                onClick={() => navigate('/houses')}
                endIcon={<ArrowRight size={18} />}
                sx={{
                  background: `linear-gradient(135deg, ${gold}, #B87333)`,
                  color: '#fff', px: 4, py: 1.75,
                  fontSize: '0.9rem', fontWeight: 500,
                  boxShadow: 'none',
                  '&:hover': { boxShadow: `0 8px 30px ${gold}50`, transform: 'translateY(-1px)' },
                  transition: 'all 0.3s',
                }}
              >
                Explore Properties
              </Button>
              <Button
                variant="outlined" size="large"
                onClick={() => navigate('/services')}
                sx={{
                  borderColor: 'rgba(255,255,255,0.3)', color: '#fff', px: 4, py: 1.75,
                  fontSize: '0.9rem',
                  '&:hover': { borderColor: gold, color: gold, background: 'transparent' },
                }}
              >
                Our Services
              </Button>
            </Box>
          </Box>

          {/* ─── SEARCH BAR ─── */}
          <Paper
            elevation={0}
            sx={{
              mt: 8, p: { xs: 2.5, md: 3 },
              background: isDark ? 'rgba(10,10,10,0.85)' : 'rgba(255,255,255,0.95)',
              backdropFilter: 'blur(20px)',
              border: `1px solid ${isDark ? 'rgba(201,169,110,0.2)' : 'rgba(201,169,110,0.3)'}`,
              borderRadius: 2,
            }}
          >
            <Typography sx={{ fontSize: '0.7rem', color: theme.palette.text.secondary, letterSpacing: '0.12em', textTransform: 'uppercase', mb: 2 }}>
              Find Your Property
            </Typography>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={6} md={3}>
                <TextField select fullWidth label="Property Type" size="small"
                  value={search.type} onChange={(e) => setSearch(p => ({ ...p, type: e.target.value }))}>
                  {propertyTypes.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField select fullWidth label="Location" size="small"
                  value={search.location} onChange={(e) => setSearch(p => ({ ...p, location: e.target.value }))}>
                  {locations.map(l => <MenuItem key={l} value={l}>{l}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField select fullWidth label="Price Range" size="small"
                  value={search.price} onChange={(e) => setSearch(p => ({ ...p, price: e.target.value }))}>
                  {priceRanges.map(p => <MenuItem key={p} value={p}>{p}</MenuItem>)}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button fullWidth variant="contained" size="medium" onClick={() => navigate('/houses')}
                  sx={{
                    py: 1.1,
                    background: `linear-gradient(135deg, ${gold}, #B87333)`,
                    color: '#fff', boxShadow: 'none',
                    '&:hover': { boxShadow: `0 4px 20px ${gold}40` },
                  }}>
                  Search Properties
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </Container>
      </Box>

      {/* ─── STATS ─── */}
      <Box sx={{ background: isDark ? '#0D0D0D' : '#fff', borderBottom: `1px solid ${theme.palette.divider}` }}>
        <Container maxWidth="lg">
          <Grid container>
            {stats.map((s, i) => (
              <Grid item xs={6} md={3} key={i}>
                <Box sx={{
                  py: 5, px: 3,
                  borderRight: i < 3 ? `1px solid ${theme.palette.divider}` : 'none',
                  textAlign: 'center',
                }}>
                  <Typography sx={{
                    fontFamily: '"Cormorant Garamond", serif',
                    fontSize: '2.8rem', fontWeight: 300, color: gold, lineHeight: 1,
                  }}>
                    {s.value}
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary, mt: 0.75, letterSpacing: '0.05em' }}>
                    {s.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ─── FEATURED HOUSES ─── */}
      <Box sx={{ py: 12, background: isDark ? '#0A0A0A' : '#FAFAF8' }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 6, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.15em', textTransform: 'uppercase', mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 24, height: 1, background: gold }} /> Featured
              </Typography>
              <Typography variant="h2" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
                Exceptional Properties
              </Typography>
            </Box>
            <Button endIcon={<ArrowRight size={16} />} onClick={() => navigate('/houses')}
              sx={{
                color: gold, borderBottom: `1px solid ${gold}50`, borderRadius: 0,
                pb: 0.25, '&:hover': { background: 'transparent', borderColor: gold },
              }}>
              View All Properties
            </Button>
          </Box>

          <Grid container spacing={3}>
            {featured.map((h) => (
              <Grid item xs={12} sm={6} md={4} key={h.id}>
                <HouseCard house={h} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ─── SERVICES ─── */}
      <Box sx={{ py: 12, background: isDark ? '#080808' : '#fff' }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.15em', textTransform: 'uppercase', mb: 1.5 }}>
              What We Offer
            </Typography>
            <Typography variant="h2" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: { xs: '2.5rem', md: '3.5rem' }, mb: 2 }}>
              A Complete Luxury Experience
            </Typography>
            <Typography sx={{ color: theme.palette.text.secondary, maxWidth: 540, mx: 'auto', lineHeight: 1.8 }}>
              Every aspect of your property journey is handled with meticulous care and the highest professional standards.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {services.map((s, i) => (
              <Grid item xs={12} sm={6} md={4} key={i}>
                <ServiceCard icon={s.icon} title={s.title} description={s.description} delay={i * 80} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* ─── TESTIMONIALS ─── */}
      <Box sx={{ py: 12, background: isDark ? '#0D0D0D' : '#FAFAF8' }}>
        <Container maxWidth="md">
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.15em', textTransform: 'uppercase', mb: 1.5 }}>
              Client Stories
            </Typography>
            <Typography variant="h2" sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, fontSize: { xs: '2.5rem', md: '3.5rem' } }}>
              Words From Our Clients
            </Typography>
          </Box>

          <Box sx={{ textAlign: 'center' }}>
            <Box sx={{
              mb: 4, p: { xs: 3, md: 6 },
              background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: 2, position: 'relative',
              '&::before': {
                content: '"\\201C"',
                position: 'absolute', top: 20, left: 36,
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: '8rem', color: `${gold}20`, lineHeight: 1,
              },
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={gold} color={gold} />)}
              </Box>
              <Typography sx={{
                fontFamily: '"Cormorant Garamond", serif',
                fontSize: { xs: '1.2rem', md: '1.5rem' }, fontStyle: 'italic',
                color: theme.palette.text.primary, lineHeight: 1.7, mb: 4,
              }}>
                "{testimonials[activeTestimonial].quote}"
              </Typography>
              <Avatar
                src={testimonials[activeTestimonial].avatar}
                sx={{ width: 52, height: 52, mx: 'auto', mb: 1.5, border: `2px solid ${gold}` }}
              />
              <Typography sx={{ fontWeight: 600, fontSize: '0.9rem', color: theme.palette.text.primary }}>
                {testimonials[activeTestimonial].name}
              </Typography>
              <Typography sx={{ fontSize: '0.8rem', color: theme.palette.text.secondary, mt: 0.5 }}>
                {testimonials[activeTestimonial].role}
              </Typography>
            </Box>

            {/* Nav dots */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1 }}>
              {testimonials.map((_, i) => (
                <Box key={i} onClick={() => setActiveTestimonial(i)} sx={{
                  width: i === activeTestimonial ? 24 : 8, height: 8,
                  borderRadius: 4,
                  background: i === activeTestimonial ? gold : theme.palette.divider,
                  cursor: 'pointer', transition: 'all 0.3s',
                }} />
              ))}
            </Box>
          </Box>
        </Container>
      </Box>

      {/* ─── CTA BANNER ─── */}
      <Box sx={{
        py: 10,
        background: `linear-gradient(135deg, ${gold}15 0%, ${gold}05 100%)`,
        borderTop: `1px solid ${gold}20`, borderBottom: `1px solid ${gold}20`,
      }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h2" sx={{
            fontFamily: '"Cormorant Garamond", serif', fontWeight: 300,
            fontSize: { xs: '2rem', md: '3rem' }, mb: 2,
          }}>
            Ready to Find Your Dream Property?
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary, mb: 4, fontSize: '1rem' }}>
            Join thousands of discerning clients who trust CasaLux for their luxury real estate needs.
          </Typography>
          <Button
            variant="contained" size="large"
            onClick={() => navigate('/signup')}
            endIcon={<ArrowRight size={18} />}
            sx={{
              background: `linear-gradient(135deg, ${gold}, #B87333)`,
              color: '#fff', px: 5, py: 1.75,
              boxShadow: 'none',
              '&:hover': { boxShadow: `0 8px 30px ${gold}40` },
            }}>
            Get Started Today
          </Button>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
