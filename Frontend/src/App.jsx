import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Houses from "./pages/Houses";
import StudentLogin from "./pages/auth/StudentLogin";
import StudentRegister from "./pages/auth/StudentRegister";
import LandlordLogin from "./pages/auth/LandlordLogin";
import LandlordRegister from "./pages/auth/LandlordRegister";
import AdminLogin from "./pages/auth/AdminLogin";
import StudentDashboard from "./pages/student/StudentDashboard";
import LandlordDashboard from "./pages/landlord/LandlordDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";
import CommunityChat from "./pages/CommunityChat";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/houses" element={<Houses />} />

        {/* Auth */}
        <Route path="/login/student" element={<StudentLogin />} />
        <Route path="/register/student" element={<StudentRegister />} />
        <Route path="/login/landlord" element={<LandlordLogin />} />
        <Route path="/register/landlord" element={<LandlordRegister />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Dashboards */}
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/landlord/dashboard" element={<LandlordDashboard />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />

        {/* COMMUNITY CHAT - THIS WAS MISSING */}
        <Route path="/community-chat" element={<CommunityChat />} />

        {/* Fallback - if route not found, go home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}