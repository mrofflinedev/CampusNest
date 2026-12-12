import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function StudentLogin() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try { await login(username, password, 'student'); navigate('/student/dashboard'); }
    catch (err) { setError(err.response?.data?.error || err.message || 'Login failed'); }
  };

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 48, maxWidth: 480 }}>
      <p className="eyebrow">Welcome back • Student</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Login to CampusNest</h1>
      <p className="muted" style={{ marginTop: 8 }}>Find your room in Homa Bay in 3 taps.</p>
      <form onSubmit={handleSubmit} className="card card-pad" style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div><label className="label">Admission Number</label><input value={username} onChange={e => setUsername(e.target.value)} required className="input" placeholder="Your admission number" /></div>
        <div><label className="label">Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required className="input" placeholder="••••••••" /></div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn btn-blue" style={{ width: '100%' }}>Login →</button>
        <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>No account? <Link to="/student/register" style={{ color: '#A45D45', fontWeight: 700 }}>Create one free</Link></p>
        <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>Are you a landlord? <Link to="/landlord/login" style={{ color: '#A45D45', fontWeight: 700 }}>Landlord Login →</Link></p>
      </form>
    </div>
  );
}