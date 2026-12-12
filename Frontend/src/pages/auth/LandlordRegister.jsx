import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function LandlordRegister() {
  const [form, setForm] = useState({ username: '', first_name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try {
      await register({ ...form, role: 'landlord', admission: '' });
      navigate('/landlord/dashboard');
    } catch (err) {
      setError(JSON.stringify(err.response?.data || err.message || 'Registration failed'));
    }
  };

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 48, maxWidth: 480 }}>
      <p className="eyebrow">Join Free • Landlord</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Create landlord account</h1>
      <p className="muted" style={{ marginTop: 8 }}>Post your house in Homa Bay and reach 200+ students.</p>
      <form onSubmit={handleSubmit} className="card card-pad" style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div><label className="label">Full Name</label><input name="first_name" value={form.first_name} onChange={handleChange} required className="input" placeholder="e.g. Mama Njoroge" /></div>
        <div><label className="label">Username</label><input name="username" value={form.username} onChange={handleChange} required className="input" placeholder="e.g. landlord1" /></div>
        <div><label className="label">Phone (M-Pesa)</label><input name="phone" value={form.phone} onChange={handleChange} required className="input" placeholder="0712345678" /></div>
        <div><label className="label">Email</label><input name="email" type="email" value={form.email} onChange={handleChange} className="input" placeholder="you@gmail.com" /></div>
        <div><label className="label">Password</label><input name="password" type="password" value={form.password} onChange={handleChange} required className="input" placeholder="Min 6 characters" /></div>
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn btn-green" style={{ width: '100%' }}>Create Landlord Account →</button>
        <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>Already have account? <Link to="/landlord/login" style={{ color: '#1E7A4A', fontWeight: 700 }}>Login</Link></p>
      </form>
    </div>
  );
}