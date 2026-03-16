import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Box, Button, IconButton, Drawer, List, ListItem,
  ListItemButton, ListItemText, useTheme, useScrollTrigger, Avatar,
  Menu, MenuItem, Divider, Typography
} from '@mui/material';
import { Menu as MenuIcon, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Properties', path: '/houses' },
  { label: 'Services', path: '/services' },
];

export default function Navbar() {
  const theme = useTheme();
  const { mode } = useThemeMode();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);

  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 50 });

  const isDark = mode === 'dark';
  const isTransparent = !trigger && location.pathname === '/';

  const navBg = isTransparent
    ? 'transparent'
    : isDark
    ? 'rgba(10,10,10,0.95)'
    : 'rgba(250,250,248,0.95)';

  const handleUserMenu = (e) => setAnchorEl(e.currentTarget);
  const handleClose = () => setAnchorEl(null);
  const handleLogout = () => { logout(); handleClose(); navigate('/'); };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={isTransparent ? 0 : 1}
        sx={{
          background: navBg,
          backdropFilter: isTransparent ? 'none' : 'blur(20px)',
          borderBottom: isTransparent ? 'none' : `1px solid ${theme.palette.divider}`,
          transition: 'all 0.4s ease',
        }}
      >
        <Toolbar sx={{ maxWidth: 1400, mx: 'auto', width: '100%', px: { xs: 2, md: 4 }, py: 1.5 }}>
          {/* Logo */}
          <Box component={Link} to="/" sx={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
            <Box sx={{
              width: 32, height: 32, background: `linear-gradient(135deg, ${theme.palette.gold} 0%, ${theme.palette.copper} 100%)`,
              borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Typography sx={{ color: '#fff', fontFamily: 'Cormorant Garamond', fontWeight: 700, fontSize: '1rem' }}>C</Typography>
            </Box>
            <Typography sx={{
              fontFamily: '"Cormorant Garamond", serif',
              fontWeight: 600, fontSize: '1.4rem',
              color: isTransparent ? '#fff' : theme.palette.text.primary,
              letterSpacing: '0.05em',
            }}>
              CasaLux
            </Typography>
          </Box>

          {/* Desktop Nav */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
            {navLinks.map((link) => (
              <Button
                key={link.path}
                component={Link}
                to={link.path}
                sx={{
                  color: isTransparent ? 'rgba(255,255,255,0.85)' : theme.palette.text.secondary,
                  fontSize: '0.85rem',
                  fontWeight: 400,
                  px: 2,
                  letterSpacing: '0.03em',
                  '&:hover': { color: theme.palette.gold, background: 'transparent' },
                  ...(location.pathname === link.path && {
                    color: theme.palette.gold,
                  }),
                }}
              >
                {link.label}
              </Button>
            ))}

            <Box sx={{ mx: 1 }}>
              <ThemeToggle />
            </Box>

            {user ? (
              <>
                <IconButton onClick={handleUserMenu} sx={{ p: 0.5 }}>
                  <Avatar
                    src={user.avatar}
                    sx={{ width: 36, height: 36, border: `2px solid ${theme.palette.gold}` }}
                  >
                    {user.name?.[0]}
                  </Avatar>
                </IconButton>
                <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}
                  PaperProps={{ sx: { mt: 1, minWidth: 180, background: theme.palette.background.paper } }}>
                  <MenuItem onClick={() => { navigate('/dashboard'); handleClose(); }}>Dashboard</MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>Sign Out</MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button component={Link} to="/login" variant="outlined"
                  sx={{
                    borderColor: isTransparent ? 'rgba(255,255,255,0.4)' : theme.palette.divider,
                    color: isTransparent ? '#fff' : theme.palette.text.primary,
                    fontSize: '0.85rem', px: 2.5,
                    '&:hover': { borderColor: theme.palette.gold, color: theme.palette.gold, background: 'transparent' },
                  }}>
                  Sign In
                </Button>
                <Button component={Link} to="/signup" variant="contained"
                  sx={{
                    ml: 1,
                    background: `linear-gradient(135deg, ${theme.palette.gold} 0%, ${theme.palette.copper} 100%)`,
                    color: '#fff', fontSize: '0.85rem', px: 2.5,
                    boxShadow: 'none',
                    '&:hover': { boxShadow: `0 4px 20px ${theme.palette.gold}40` },
                  }}>
                  Join
                </Button>
              </>
            )}

            <Button
              component={Link} to="/admin/login"
              size="small"
              sx={{
                ml: 1,
                color: isTransparent ? 'rgba(255,255,255,0.5)' : theme.palette.text.secondary,
                fontSize: '0.7rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                border: `1px solid ${isTransparent ? 'rgba(255,255,255,0.2)' : theme.palette.divider}`,
                px: 1.5,
                '&:hover': { borderColor: theme.palette.gold, color: theme.palette.gold },
              }}>
              Admin
            </Button>
          </Box>

          {/* Mobile */}
          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1 }}>
            <ThemeToggle />
            <IconButton onClick={() => setDrawerOpen(true)}
              sx={{ color: isTransparent ? '#fff' : theme.palette.text.primary }}>
              <MenuIcon size={22} />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}
        PaperProps={{ sx: { width: 280, background: theme.palette.background.paper } }}>
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'flex-end' }}>
          <IconButton onClick={() => setDrawerOpen(false)}><X size={20} /></IconButton>
        </Box>
        <List>
          {navLinks.map((link) => (
            <ListItem key={link.path} disablePadding>
              <ListItemButton component={Link} to={link.path} onClick={() => setDrawerOpen(false)}>
                <ListItemText primary={link.label} primaryTypographyProps={{ fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem' }} />
              </ListItemButton>
            </ListItem>
          ))}
          <Divider sx={{ my: 1 }} />
          {user ? (
            <>
              <ListItem disablePadding>
                <ListItemButton component={Link} to="/dashboard" onClick={() => setDrawerOpen(false)}>
                  <ListItemText primary="Dashboard" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton onClick={() => { logout(); setDrawerOpen(false); navigate('/'); }}>
                  <ListItemText primary="Sign Out" primaryTypographyProps={{ color: 'error.main' }} />
                </ListItemButton>
              </ListItem>
            </>
          ) : (
            <>
              <ListItem disablePadding>
                <ListItemButton component={Link} to="/login" onClick={() => setDrawerOpen(false)}>
                  <ListItemText primary="Sign In" />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton component={Link} to="/signup" onClick={() => setDrawerOpen(false)}>
                  <ListItemText primary="Join CasaLux" />
                </ListItemButton>
              </ListItem>
            </>
          )}
          <ListItem disablePadding>
            <ListItemButton component={Link} to="/admin/login" onClick={() => setDrawerOpen(false)}>
              <ListItemText primary="Admin Portal" primaryTypographyProps={{ fontSize: '0.8rem', color: theme.palette.text.secondary }} />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}
