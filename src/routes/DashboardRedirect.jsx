import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const DashboardRedirect = () => {
  const { user } = useAuth();
  const routeByRole = {
    admin: "/dashboard/admin",
    doctor: "/dashboard/doctor",
    mr: "/dashboard/mr"
  };

  return <Navigate to={routeByRole[user?.role] || "/dashboard/admin"} replace />;
};

export default DashboardRedirect;
