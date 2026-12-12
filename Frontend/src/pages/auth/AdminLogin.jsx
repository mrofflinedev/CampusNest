import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try { await login(username, password, 'admin'); navigate('/admin/dashboard'); }
    catch (err) { setError(err.response?.data?.error || err.message || 'Login failed — are you admin?'); }
  };

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 48, maxWidth: 480 }}>
      <p className="eyebrow">Admin Only • CampusNest</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Admin Login 🛡️</h1>
      <p className="muted" style={{ marginTop: 8 }}>Approve houses, manage bookings and users.</p>
      <form onSubmit={handleSubmit} className="card card-pad" style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div><label className="label">Admin Username</label><input value={username} onChange={e => setUsername(e.target.value)} required className="input" placeholder="admin" /></div>
        <div><label className="label">Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="input" placeholder="••••••••" /></div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn btn-dark" style={{ width: '100%' }}>Login as Admin →</button>
        <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>Not admin? <Link to="/" style={{ color: '#342F2A', fontWeight: 700 }}>Go Home</Link></p>
      </form>
    </div>
  );
}