import { Box, Container, Grid, Typography, useTheme } from '@mui/material';
import { Home, Shield, Wrench, MapPin, TrendingUp, Award, Clock, HeartHandshake, KeyRound, Sparkles, Globe, CreditCard } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import Footer from '../components/Footer';

const services = [
  { icon: Home, title: "Luxury Residences", description: "Access our hand-curated global portfolio of extraordinary properties, from urban penthouses to private island retreats. Every listing meets our exacting standards." },
  { icon: Shield, title: "Secure Booking", description: "Military-grade encryption and verified identity protocols protect every transaction. Your data and financial details are never compromised." },
  { icon: Wrench, title: "24/7 Maintenance", description: "Dedicated facilities management teams respond within 2 hours to any property concern. Our technicians are available around the clock, every day of the year." },
  { icon: MapPin, title: "Prime Locations", description: "Exclusive access to properties in the world's most sought-after addresses. From Park Avenue to the Côte d'Azur, we know where the finest properties are." },
  { icon: TrendingUp, title: "Investment Advisory", description: "Proprietary market intelligence and seasoned advisors guide your real estate investment decisions. Maximize returns while enjoying unparalleled lifestyle." },
  { icon: Award, title: "White-Glove Service", description: "From first inquiry to move-in day, your dedicated specialist handles every detail. We set the standard for what bespoke service truly means." },
  { icon: Clock, title: "Flexible Stays", description: "Whether a short corporate retreat or a year-long residence, our flexible lease terms accommodate your schedule. No rigid timelines, just pure flexibility." },
  { icon: HeartHandshake, title: "Concierge Services", description: "Personal shopping, private chef arrangements, transportation, event planning — your concierge curates every aspect of your lifestyle seamlessly." },
  { icon: KeyRound, title: "Seamless Move-In", description: "Fully furnished and equipped properties ensure you arrive to a home ready for living from day one. Linens, kitchenware, and tech systems all prepared." },
  { icon: Sparkles, title: "Housekeeping", description: "Professional housekeeping services available on-demand or scheduled. Your home is maintained to the same standards as the world's finest hotels." },
  { icon: Globe, title: "Global Portfolio", description: "Properties across 150+ cities on 6 continents. Whether your needs take you to Tokyo, Dubai, or New York, CasaLux has your perfect property waiting." },
  { icon: CreditCard, title: "Transparent Pricing", description: "No hidden fees, no surprise charges. Our all-inclusive pricing structure means you know exactly what you're paying from day one." },
];

export default function ServicesPage() {
  const theme = useTheme();
  const gold = theme.palette.gold;
  const isDark = theme.palette.mode === 'dark';

  return (
    <Box sx={{ minHeight: '100vh', background: isDark ? '#0A0A0A' : '#FAFAF8' }}>
      {/* Header */}
      <Box sx={{
        pt: 16, pb: 10,
        background: isDark ? '#080808' : '#fff',
        borderBottom: `1px solid ${theme.palette.divider}`,
        textAlign: 'center',
      }}>
        <Container maxWidth="md">
          <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.15em', textTransform: 'uppercase', mb: 1.5 }}>
            Our Services
          </Typography>
          <Typography variant="h1" sx={{
            fontFamily: '"Cormorant Garamond", serif', fontWeight: 300,
            fontSize: { xs: '2.5rem', md: '4.5rem' }, mb: 2,
          }}>
            Luxury Redefined
          </Typography>
          <Typography sx={{ color: theme.palette.text.secondary, fontSize: '1.05rem', lineHeight: 1.8, maxWidth: 580, mx: 'auto' }}>
            Every service we offer is designed around one principle: providing an experience so seamless and elevated that our clients want for nothing.
          </Typography>
        </Container>
      </Box>

      {/* Decorative strip */}
      <Box sx={{
        height: 4,
        background: `linear-gradient(90deg, transparent, ${gold}, #B87333, ${gold}, transparent)`,
        opacity: 0.6,
      }} />

      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Grid container spacing={3}>
          {services.map((s, i) => (
            <Grid item xs={12} sm={6} md={4} key={i}>
              <ServiceCard icon={s.icon} title={s.title} description={s.description} delay={i * 60} />
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Promise section */}
      <Box sx={{ py: 10, background: isDark ? '#080808' : '#fff', borderTop: `1px solid ${theme.palette.divider}` }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography sx={{ fontSize: '0.7rem', color: gold, letterSpacing: '0.15em', textTransform: 'uppercase', mb: 2 }}>
            The CasaLux Promise
          </Typography>
          <Typography variant="h2" sx={{
            fontFamily: '"Cormorant Garamond", serif', fontWeight: 300,
            fontSize: { xs: '2rem', md: '3rem' }, mb: 3, fontStyle: 'italic',
          }}>
            "Excellence is not a destination — it is our baseline."
          </Typography>
          <Box sx={{ width: 60, height: 1, background: gold, mx: 'auto', opacity: 0.6 }} />
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
