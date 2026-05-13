import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "../layouts/AppLayout.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import DashboardRedirect from "./DashboardRedirect.jsx";
import LandingPage from "../pages/LandingPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import DoctorDashboard from "../pages/DoctorDashboard.jsx";
import MRDashboard from "../pages/MRDashboard.jsx";
import AdminDashboard from "../pages/AdminDashboard.jsx";
import AppointmentBooking from "../pages/AppointmentBooking.jsx";
import CalendarScheduling from "../pages/CalendarScheduling.jsx";
import NotificationsPage from "../pages/NotificationsPage.jsx";
import AnalyticsDashboard from "../pages/AnalyticsDashboard.jsx";
import ProfileManagement from "../pages/ProfileManagement.jsx";
import ReportsPage from "../pages/ReportsPage.jsx";
import SettingsPage from "../pages/SettingsPage.jsx";
import NotFound from "../pages/NotFound.jsx";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/"
      element={
        <ProtectedRoute>
          <AppLayout />
        </ProtectedRoute>
      }
    >
      <Route path="dashboard" element={<DashboardRedirect />} />
      <Route path="dashboard/doctor" element={<DoctorDashboard />} />
      <Route path="dashboard/mr" element={<MRDashboard />} />
      <Route path="dashboard/admin" element={<AdminDashboard />} />
      <Route path="appointments" element={<AppointmentBooking />} />
      <Route path="calendar" element={<CalendarScheduling />} />
      <Route path="notifications" element={<NotificationsPage />} />
      <Route path="analytics" element={<AnalyticsDashboard />} />
      <Route path="profile" element={<ProfileManagement />} />
      <Route path="reports" element={<ReportsPage />} />
      <Route path="settings" element={<SettingsPage />} />
    </Route>
    <Route path="/app" element={<Navigate to="/dashboard" replace />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
