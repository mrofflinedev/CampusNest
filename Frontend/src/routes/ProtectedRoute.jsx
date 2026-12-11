import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/houses" />;
  // Admin must approve first
  if (user.role !== "admin" && user.status === "pending") {
    return <div className="text-center p-10 bg-yellow-50 rounded-xl"><h2 className="font-bold text-xl">⏳ Waiting for Admin Approval</h2><p className="mt-2">Hi {user.name}, your account is pending. Admin will approve you soon.</p><p className="text-sm text-gray-500 mt-2">You can browse houses, but you can't book / post until approved.</p></div>;
  }
  return children;
}