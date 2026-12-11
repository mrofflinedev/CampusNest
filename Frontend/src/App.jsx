import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

// Pages - General
import Home from "./pages/Home";
import Houses from "./pages/Houses";
import HouseDetails from "./pages/HouseDetails";

// Pages - Auth
import StudentLogin from "./pages/auth/StudentLogin";
import StudentRegister from "./pages/auth/StudentRegister";
import LandlordLogin from "./pages/auth/LandlordLogin";
import LandlordRegister from "./pages/auth/LandlordRegister";
import AdminLogin from "./pages/auth/AdminLogin";

// Pages - Student
import StudentDashboard from "./pages/student/StudentDashboard";

// Pages - Landlord (Batch 3)
import LandlordDashboard from "./pages/landlord/LandlordDashboard";
import MyHouses from "./pages/landlord/MyHouses";
import PostHouse from "./pages/landlord/PostHouse";

// Pages - Admin
import AdminDashboard from "./pages/admin/AdminDashboard";

// Auth Guard
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/houses" element={<Houses />} />
          <Route path="/houses/:id" element={<HouseDetails />} />

          {/* Auth Routes */}
          <Route path="/login/student" element={<StudentLogin />} />
          <Route path="/register/student" element={<StudentRegister />} />
          <Route path="/login/landlord" element={<LandlordLogin />} />
          <Route path="/register/landlord" element={<LandlordRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Student - Protected */}
          <Route
            path="/student/dashboard"
            element={
              <ProtectedRoute allowedRoles={["student"]}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          {/* Landlord - Protected - Batch 3 */}
          <Route
            path="/landlord/dashboard"
            element={
              <ProtectedRoute allowedRoles={["landlord"]}>
                <LandlordDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/landlord/my-houses"
            element={
              <ProtectedRoute allowedRoles={["landlord"]}>
                <MyHouses />
              </ProtectedRoute>
            }
          />
          <Route
            path="/landlord/post-house"
            element={
              <ProtectedRoute allowedRoles={["landlord"]}>
                <PostHouse />
              </ProtectedRoute>
            }
          />
          {/* Old /post-house link - redirect to new one */}
          <Route path="/post-house" element={<Navigate to="/landlord/post-house" replace />} />

          {/* Admin - Protected */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}