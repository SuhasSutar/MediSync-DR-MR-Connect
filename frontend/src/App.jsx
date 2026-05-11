import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/DashboardLayout';
import DoctorDashboard from './pages/DoctorDashboard';
import MRDashboard from './pages/MRDashboard';
import AdminDashboard from './pages/AdminDashboard';
import BookAppointment from './pages/BookAppointment';
import PlaceholderPage from './pages/PlaceholderPage';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useAuth();

  if (loading) return <div className="text-center mt-5"><div className="spinner-border text-primary"></div></div>;
  if (!user) return <Navigate to="/login" />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/dashboard" />;

  return children;
};

const DashboardRedirect = () => {
  const { user } = useAuth();
  if (user?.role === 'doctor') return <DoctorDashboard />;
  if (user?.role === 'mr') return <MRDashboard />;
  if (user?.role === 'admin') return <AdminDashboard />;
  return <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          
          <Route path="/" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route path="dashboard" element={<DashboardRedirect />} />
            <Route path="book" element={<ProtectedRoute allowedRoles={['mr']}><BookAppointment /></ProtectedRoute>} />
            {/* Add other sub-routes like /history, /appointments here */}
            <Route path="history" element={<ProtectedRoute allowedRoles={['mr']}><MRDashboard /></ProtectedRoute>} />
            <Route path="appointments" element={<ProtectedRoute allowedRoles={['doctor']}><DoctorDashboard /></ProtectedRoute>} />
            <Route path="calendar" element={<PlaceholderPage title="Calendar Scheduling" />} />
            <Route path="reports" element={<PlaceholderPage title="Clinical Reports" />} />
            <Route path="settings" element={<PlaceholderPage title="System Settings" />} />
            <Route path="profile" element={<PlaceholderPage title="Profile Management" />} />
            <Route path="users" element={<ProtectedRoute allowedRoles={['admin']}><PlaceholderPage title="User Management" /></ProtectedRoute>} />
          </Route>

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
