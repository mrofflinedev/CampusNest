import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';

// Pages
import Home from './pages/Home';
import Houses from './pages/Houses';
import HouseDetails from './pages/HouseDetails';
import PostHouse from './pages/PostHouse';
import CommunityChat from './pages/CommunityChat';
import Resources from './pages/Resources';
import Profile from './pages/Profile';

// Auth
import StudentLogin from './pages/auth/StudentLogin';
import StudentRegister from './pages/auth/StudentRegister';
import LandlordLogin from './pages/auth/LandlordLogin';
import LandlordRegister from './pages/auth/LandlordRegister';
import AdminLogin from './pages/auth/AdminLogin';

// Dashboards
import StudentDashboard from './pages/student/StudentDashboard';
import LandlordDashboard from './pages/landlord/LandlordDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

export default function App() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{ flex: 1 }}>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/houses" element={<Houses />} />
          <Route path="/houses/:id" element={<HouseDetails />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/chat" element={<CommunityChat />} />
          <Route path="/post-house" element={<PostHouse />} />
          <Route path="/profile" element={<Profile />} />

          {/* Auth */}
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/register" element={<StudentRegister />} />
          <Route path="/landlord/login" element={<LandlordLogin />} />
          <Route path="/landlord/register" element={<LandlordRegister />} />
          <Route path="/admin/login" element={<AdminLogin />} />

          {/* Dashboards */}
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/landlord/dashboard" element={<LandlordDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* Fallback */}
          <Route path="*" element={
            <div style={{ padding: 40, textAlign: 'center' }}>
              <h2>404 - Page Not Found</h2>
              <p>That page doesn't exist.</p>
              <Link to="/">Go Home →</Link>
            </div>
          } />
        </Routes>
      </div>

      <footer style={{ textAlign: 'center', padding: 24, borderTop: '1px solid #D8D3C8', color: '#3A4A4A', fontSize: 13, background: '#EAE7DE' }}>
  CampusNest • Tom Mboya University • Homa Bay • Built by Collins Wawire
</footer>
    </div>
  );
}