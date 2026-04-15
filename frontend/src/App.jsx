import { Routes, Route, Navigate } from 'react-router-dom';
import { ComplaintProvider } from './context/ComplaintContext';
import { AuthProvider } from './context/AuthContext'; // Admin auth
import { useAuth } from './hooks/useAuth';
import { UserAuthProvider } from './context/UserAuthContext'; // User auth
import { useUserAuth } from './hooks/useUserAuth';

// Pages - Public
import LandingPage from './pages/LandingPage';
import AboutPage from './pages/AboutPage';
import HowItWorksPage from './pages/HowItWorksPage';
import AdvocateRulesPage from './pages/AdvocateRulesPage';

// Pages - User Auth
import UserLoginPage from './pages/UserLoginPage';
import UserRegisterPage from './pages/UserRegisterPage';
import UserDashboard from './pages/UserDashboard';

// Pages - Complaint
import ComplaintFormPage from './pages/ComplaintFormPage';
import ManualComplaintPage from './pages/ManualComplaintPage';
import LegalInsightsPage from './pages/LegalInsightsPage';

// Pages - Admin
import LoginPage from './pages/LoginPage';       // Admin login (kept as-is)
import AdminDashboard from './pages/AdminDashboard';
import AdminAdvocateRulesPage from './pages/AdminAdvocateRulesPage';

// Protected route: Admin
const AdminRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
};

// Protected route: User
const UserRoute = ({ children }) => {
  const { isLoggedIn } = useUserAuth();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/advocate-rules" element={<AdvocateRulesPage />} />

      {/* User Auth */}
      <Route path="/login" element={<UserLoginPage />} />
      <Route path="/register" element={<UserRegisterPage />} />

      {/* User Protected */}
      <Route path="/dashboard" element={<UserRoute><UserDashboard /></UserRoute>} />
      <Route
        path="/complaint"
        element={
          <ComplaintProvider>
            <ComplaintFormPage />
          </ComplaintProvider>
        }
      />
      <Route
        path="/manual-assistant"
        element={
          <UserRoute>
            <ManualComplaintPage />
          </UserRoute>
        }
      />
      <Route
        path="/legal-insights"
        element={
          <UserRoute>
            <LegalInsightsPage />
          </UserRoute>
        }
      />

      {/* Admin Auth */}
      <Route path="/admin/login" element={<LoginPage />} />
      <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
      <Route path="/admin/advocate-rules" element={<AdminRoute><AdminAdvocateRulesPage /></AdminRoute>} />

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <UserAuthProvider>
        <AppRoutes />
      </UserAuthProvider>
    </AuthProvider>
  );
}

export default App;
