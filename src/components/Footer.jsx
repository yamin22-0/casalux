import { Box, Container, Grid, Typography, Link, Divider, useTheme, IconButton } from '@mui/material';
import { Instagram, Twitter, Linkedin, Facebook } from 'lucide-react';

export default function Footer() {
  const theme = useTheme();

  const sections = [
    {
      title: 'Platform',
      links: ['Properties', 'Services', 'How It Works', 'Pricing'],
    },
    {
      title: 'Company',
      links: ['About CasaLux', 'Careers', 'Press', 'Contact'],
    },
    {
      title: 'Legal',
      links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Licensing'],
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        background: theme.palette.mode === 'dark' ? '#080808' : '#0F0F0F',
        borderTop: `1px solid rgba(201,169,110,0.1)`,
        pt: 8, pb: 4,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={6}>
          {/* Brand */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
              <Box sx={{
                width: 30, height: 30,
                background: 'linear-gradient(135deg, #C9A96E 0%, #B87333 100%)',
                borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Typography sx={{ color: '#fff', fontFamily: '"Cormorant Garamond"', fontWeight: 700 }}>C</Typography>
              </Box>
              <Typography sx={{ fontFamily: '"Cormorant Garamond", serif', fontWeight: 600, fontSize: '1.3rem', color: '#fff', letterSpacing: '0.05em' }}>
                CasaLux
              </Typography>
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem', lineHeight: 1.8, mb: 3, maxWidth: 280 }}>
              The world's most discerning real estate platform. Connecting exceptional properties with extraordinary people.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, i) => (
                <IconButton key={i} size="small" sx={{
                  color: 'rgba(255,255,255,0.35)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  '&:hover': { color: '#C9A96E', borderColor: '#C9A96E20' },
                }}>
                  <Icon size={15} />
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Links */}
          {sections.map((sec) => (
            <Grid item xs={6} md={2.5} key={sec.title}>
              <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', mb: 2 }}>
                {sec.title}
              </Typography>
              {sec.links.map((l) => (
                <Link key={l} href="#" underline="none" display="block" sx={{
                  color: 'rgba(255,255,255,0.35)', fontSize: '0.875rem', mb: 1.25,
                  transition: 'color 0.2s',
                  '&:hover': { color: '#C9A96E' },
                }}>
                  {l}
                </Link>
              ))}
            </Grid>
          ))}

          {/* Contact */}
          <Grid item xs={12} md={3}>
            <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', mb: 2 }}>
              Contact
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.875rem', mb: 1 }}>
              hello@casalux.com
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.875rem', mb: 1 }}>
              +1 (800) CASALUX
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.35)', fontSize: '0.875rem' }}>
              400 Park Avenue, New York, NY 10022
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ mt: 6, mb: 3, borderColor: 'rgba(255,255,255,0.06)' }} />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.25)', fontSize: '0.8rem' }}>
            © {new Date().getFullYear()} CasaLux Platform. All rights reserved.
          </Typography>
          <Typography sx={{ color: '#C9A96E', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
            Excellence in Real Estate
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
