import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const avatar = user?.profile_pic_url || user?.profile_pic || `https://ui-avatars.com/api/?name=${user?.username || 'User'}&background=342F2A&color=fff&bold=true`;

  return (
    <header style={{ background: '#F5F0E7', borderBottom: '1px solid #D9CEBF', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: 64 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800 }}>
          <span style={{ background: '#C48C4B', width: 28, height: 28, borderRadius: 7, display: 'grid', placeItems: 'center' }}>🏠</span>
          CampusNest
        </Link>

        <nav style={{ display: 'flex', gap: 20, alignItems: 'center', fontSize: 14, fontWeight: 500 }}>
          <Link to="/houses">Houses</Link>
          <Link to="/resources">Resources</Link>
          <Link to="/chat">Chat</Link>
          {user?.role === 'landlord' && <Link to="/post-house">Post House</Link>}
        </nav>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {user ? (
            <>
              <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <img src={avatar} alt="" style={{ width: 34, height: 34, borderRadius: '50%', objectFit: 'cover', border: '1px solid #D9CEBF' }} />
                <span style={{ fontSize: 13, lineHeight: 1.2 }}><b>{user.first_name || user.username}</b><br /><span className="muted" style={{ textTransform: 'capitalize' }}>{user.role}</span></span>
              </Link>
              {user.role === 'admin' ? (
  <Link to="/admin/dashboard" className="btn btn-dark" style={{ padding: '7px 14px' }}>Admin Dashboard</Link>
) : user.role === 'landlord' ? (
  <Link to="/landlord/dashboard" className="btn btn-outline" style={{ padding: '7px 14px' }}>Dashboard</Link>
) : (
  <Link to="/student/dashboard" className="btn btn-outline" style={{ padding: '7px 14px' }}>Dashboard</Link>
)}
              <button onClick={() => { logout(); navigate('/'); }} className="btn btn-link">Logout</button>
            </>
          ) : (
            <>
              <Link to="/student/login" style={{ fontWeight: 600 }}>Login</Link>
              <Link to="/student/register" className="btn btn-blue">Join Free</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}