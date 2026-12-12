import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function PostHouse() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', location: 'Homa Bay Town', price: '', bedrooms: '1 Bedroom', desc: '', image: '' });
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setMsg('');
    try {
      await api.post('/houses/', {
        ...form,
        price: parseInt(form.price),
        owner_name: [user?.first_name, user?.last_name].filter(Boolean).join(' ') || user?.username || 'Landlord',
        status: 'Pending',
        image: form.image || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      });
      setMsg('House submitted! Waiting for Admin approval ✅');
      setTimeout(() => navigate('/landlord/dashboard'), 1500);
    } catch (err) {
      setError('Failed: ' + JSON.stringify(err.response?.data || err.message));
    }
  };

  if (!user) return <div className="container" style={{ padding: 40 }}><h2>Post a House</h2><p className="muted">Please login as Landlord to post a house.</p><Link to="/landlord/login" className="btn btn-blue" style={{ marginTop: 12 }}>Login as Landlord</Link></div>;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48, maxWidth: 620 }}>
      <p className="eyebrow">Landlord • List Your House</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Post a House</h1>
      <p className="muted" style={{ marginTop: 8 }}>Hi {user.first_name || user.username} — your house goes to Admin for approval before students see it.</p>

      <form onSubmit={handleSubmit} className="card card-pad" style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div><label className="label">House Title</label><input name="title" placeholder="e.g. Sunshine Bedsitter" value={form.title} onChange={handleChange} required className="input" /></div>
        <div><label className="label">Location</label><input name="location" placeholder="Homa Bay Town" value={form.location} onChange={handleChange} required className="input" /></div>
        <div className="grid-2">
          <div><label className="label">Price per month (KSH)</label><input name="price" type="number" placeholder="8500" value={form.price} onChange={handleChange} required className="input" /></div>
          <div><label className="label">Type</label><select name="bedrooms" value={form.bedrooms} onChange={handleChange} className="input"><option>Single Room</option><option>1 Bedroom</option><option>2 Bedroom</option><option>Bedsitter</option></select></div>
        </div>
        <div><label className="label">Description</label><textarea name="desc" placeholder="Water, WiFi, distance to campus, deposit..." value={form.desc} onChange={handleChange} className="input" style={{ minHeight: 90 }} /></div>
        <div><label className="label">Image URL (optional)</label><input name="image" placeholder="https://... or leave blank for default" value={form.image} onChange={handleChange} className="input" /><p className="muted" style={{ fontSize: 12 }}>Tip: Upload to Google Drive / Imgur and paste link.</p></div>
        {msg && <p style={{ color: '#5D6B50', fontWeight: 600 }}>{msg}</p>}
        {error && <p className="error-text">{error}</p>}
        <button type="submit" className="btn btn-blue" style={{ width: '100%' }}>Submit for Approval →</button>
      </form>
    </div>
  );
}