import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="text-center py-10">Loading...</p>;

  // Not logged in at all -> send to correct login
  if (!user) {
    if (allowedRoles?.includes("admin")) return <Navigate to="/admin/login" replace />;
    if (allowedRoles?.includes("landlord")) return <Navigate to="/login/landlord" replace />;
    return <Navigate to="/login/student" replace />;
  }

  // Logged in but wrong role
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === "admin") return <Navigate to="/admin/dashboard" replace />;
    if (user.role === "landlord") return <Navigate to="/landlord/dashboard" replace />;
    return <Navigate to="/student/dashboard" replace />;
  }

  return children;
}