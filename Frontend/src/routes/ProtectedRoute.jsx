import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useAuth();
  if (!user) {
    const loginPath = allowedRoles?.includes("admin")
      ? "/admin/login"
      : allowedRoles?.includes("landlord")
        ? "/landlord/login"
        : "/student/login";
    return <Navigate to={loginPath} replace />;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    const dashboardPath = user.role === "admin"
      ? "/admin/dashboard"
      : user.role === "landlord"
        ? "/landlord/dashboard"
        : "/student/dashboard";
    return <Navigate to={dashboardPath} replace />;
  }
  return children;
}