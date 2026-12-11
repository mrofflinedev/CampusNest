import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Houses from "./pages/Houses";
import CommunityChat from "./pages/CommunityChat";

// Auth
import StudentLogin from "./pages/auth/StudentLogin";
import StudentRegister from "./pages/auth/StudentRegister";
import LandlordLogin from "./pages/auth/LandlordLogin";
import LandlordRegister from "./pages/auth/LandlordRegister";
import AdminLogin from "./pages/auth/AdminLogin";

// Dashboards
import StudentDashboard from "./pages/student/StudentDashboard";
import LandlordDashboard from "./pages/landlord/LandlordDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <div className="flex-1">
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/houses" element={<Houses />} />
          <Route path="/community-chat" element={<CommunityChat />} />

          {/* Student Auth */}
          <Route path="/login/student" element={<StudentLogin />} />
          <Route path="/register/student" element={<StudentRegister />} />

          {/* Landlord Auth */}
          <Route path="/login/landlord" element={<LandlordLogin />} />
          <Route path="/register/landlord" element={<LandlordRegister />} />

          {/* Admin Auth */}
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Dashboards */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/landlord/dashboard" element={<LandlordDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}