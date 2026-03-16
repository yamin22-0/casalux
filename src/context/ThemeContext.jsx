import { createContext, useContext, useState, useMemo } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const ThemeContext = createContext();

export const useThemeMode = () => useContext(ThemeContext);

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'dark'
      ? {
          primary: { main: '#C9A96E', light: '#DEC08A', dark: '#A8843A' },
          secondary: { main: '#8B7355', light: '#A89070', dark: '#6B5A3E' },
          background: { default: '#0A0A0A', paper: '#141414' },
          surface: '#1C1C1C',
          text: { primary: '#F5F0E8', secondary: '#A89B8A' },
          divider: 'rgba(201,169,110,0.15)',
          gold: '#C9A96E',
          copper: '#B87333',
        }
      : {
          primary: { main: '#2C2C2C', light: '#404040', dark: '#1A1A1A' },
          secondary: { main: '#8B7355', light: '#A89070', dark: '#6B5A3E' },
          background: { default: '#FAFAF8', paper: '#FFFFFF' },
          surface: '#F4F1EC',
          text: { primary: '#1A1A1A', secondary: '#6B6258' },
          divider: 'rgba(44,44,44,0.1)',
          gold: '#A8843A',
          copper: '#B87333',
        }),
  },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 300, letterSpacing: '-0.02em' },
    h2: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 400, letterSpacing: '-0.01em' },
    h3: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 400 },
    h4: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    h5: { fontFamily: '"Cormorant Garamond", serif', fontWeight: 500 },
    h6: { fontFamily: '"DM Sans", sans-serif', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '0.75rem' },
  },
  shape: { borderRadius: 2 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          textTransform: 'none',
          fontFamily: '"DM Sans", sans-serif',
          fontWeight: 500,
          letterSpacing: '0.03em',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 4 },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: { '& .MuiOutlinedInput-root': { borderRadius: 2 } },
      },
    },
  },
});

export const AppThemeProvider = ({ children }) => {
  const [mode, setMode] = useState('dark');

  const toggleTheme = () => setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};
