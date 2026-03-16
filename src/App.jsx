import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AppThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { HouseProvider } from './context/HouseContext';
import { BookingProvider } from './context/BookingContext';
import AppRoutes from './routes/AppRoutes';

export default function App() {
  return (
    <AppThemeProvider>
      <AuthProvider>
        <HouseProvider>
          <BookingProvider>
            <BrowserRouter>
              <AppRoutes />
              <Toaster
                position="top-right"
                toastOptions={{
                  style: {
                    background: '#1A1A1A',
                    color: '#F5F0E8',
                    border: '1px solid rgba(201,169,110,0.2)',
                    borderRadius: '4px',
                    fontSize: '0.875rem',
                    fontFamily: '"DM Sans", sans-serif',
                  },
                  success: {
                    iconTheme: { primary: '#C9A96E', secondary: '#1A1A1A' },
                  },
                  error: {
                    iconTheme: { primary: '#ef4444', secondary: '#fff' },
                  },
                }}
              />
            </BrowserRouter>
          </BookingProvider>
        </HouseProvider>
      </AuthProvider>
    </AppThemeProvider>
  );
}
