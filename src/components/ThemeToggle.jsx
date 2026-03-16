import { IconButton, Tooltip, useTheme } from '@mui/material';
import { Sun, Moon } from 'lucide-react';
import { useThemeMode } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { mode, toggleTheme } = useThemeMode();
  const theme = useTheme();

  return (
    <Tooltip title={mode === 'dark' ? 'Light mode' : 'Dark mode'}>
      <IconButton
        onClick={toggleTheme}
        size="small"
        sx={{
          color: theme.palette.text.secondary,
          '&:hover': { color: theme.palette.gold, background: 'transparent' },
          transition: 'color 0.2s',
        }}
      >
        {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </IconButton>
    </Tooltip>
  );
}
