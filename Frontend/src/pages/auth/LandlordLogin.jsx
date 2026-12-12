import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function LandlordLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try { await login(username, password, 'landlord'); navigate('/landlord/dashboard'); }
    catch (err) { setError(err.response?.data?.error || err.message || 'Login failed'); }
  };

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 48, maxWidth: 480 }}>
      <p className="eyebrow">Welcome back • Landlord</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Landlord Login 🏠</h1>
      <p className="muted" style={{ marginTop: 8 }}>List your house, get bookings from students, no brokers.</p>
      <form onSubmit={handleSubmit} className="card card-pad" style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div><label className="label">Email</label><input type="email" value={username} onChange={e => setUsername(e.target.value)} required className="input" placeholder="you@gmail.com" /></div>
        <div><label className="label">Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="input" placeholder="••••••••" /></div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn btn-green" style={{ width: '100%' }}>Login as Landlord →</button>
        <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>No account? <Link to="/landlord/register" style={{ color: '#5D6B50', fontWeight: 700 }}>Register as Landlord</Link></p>
        <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>Are you a student? <Link to="/student/login" style={{ color: '#A45D45', fontWeight: 700 }}>Student Login →</Link></p>
      </form>
    </div>
  );
}