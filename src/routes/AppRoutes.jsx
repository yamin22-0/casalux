import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import LandingPage from '../pages/LandingPage';
import HousesPage from '../pages/HousesPage';
import HouseDetailPage from '../pages/HouseDetailPage';
import ServicesPage from '../pages/ServicesPage';
import Login from '../pages/Login';
import Signup from '../pages/Signup';
import UserDashboard from '../user/UserDashboard';
import AdminLogin from '../admin/AdminLogin';
import AdminDashboard from '../admin/AdminDashboard';

const ProtectedUser = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
};

const ProtectedAdmin = ({ children }) => {
  const { admin } = useAuth();
  return admin ? children : <Navigate to="/admin/login" replace />;
};

function NavbarConditional() {
  const location = useLocation();
  const hideOn = ['/login', '/signup', '/admin/login', '/admin/dashboard', '/dashboard'];
  const shouldHide = hideOn.some(p => location.pathname.startsWith(p));
  return shouldHide ? null : <Navbar />;
}

export default function AppRoutes() {
  const { loading } = useAuth();
  if (loading) return null;

  return (
    <>
      <NavbarConditional />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/houses" element={<HousesPage />} />
        <Route path="/houses/:id" element={<HouseDetailPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<ProtectedUser><UserDashboard /></ProtectedUser>} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<ProtectedAdmin><AdminDashboard /></ProtectedAdmin>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
