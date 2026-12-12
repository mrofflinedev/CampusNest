import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function HouseDetails() {
  const { id } = useParams();
  const [house, setHouse] = useState(null);
  const [phone, setPhone] = useState('');
  const [mpesaCode, setMpesaCode] = useState('');
  const [bookingId, setBookingId] = useState(null);
  const [msg, setMsg] = useState('');
  const [step, setStep] = useState(1);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { api.get(`/houses/${id}/`).then(res => setHouse(res.data)); }, [id]);

  const handleBook = async () => {
    if (!user) { navigate('/student/login'); return; }
    try {
      const res = await api.post('/bookings/', { house: parseInt(id), student_phone: phone || user.phone || '', status: 'Pending', landlord_till: house.landlord_till || '', payment_status: 'Unpaid' });
      setBookingId(res.data.id);
      setStep(2);
      setMsg('Booking created! Now pay below.');
    } catch (err) { setMsg('Booking failed: ' + JSON.stringify(err.response?.data || err.message)); }
  };

  const handlePaid = async () => {
    if (!mpesaCode.trim()) { setMsg('Enter your M-Pesa code, e.g. QK7X...'); return; }
    try {
      await api.patch(`/bookings/${bookingId}/`, { mpesa_code: mpesaCode.toUpperCase(), payment_status: 'PendingVerification' });
      setMsg('✅ Code sent! Landlord will verify your payment.');
    } catch { setMsg('Failed to send code'); }
  };

  if (!house) return <div className="container" style={{ padding: 40 }}>Loading...</div>;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <Link to="/houses" className="btn btn-link">← Back to houses</Link>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: 24, marginTop: 16 }} className="house-detail-grid">
        <div>
          <img src={house.image} alt={house.title} style={{ width: '100%', height: 340, objectFit: 'cover', borderRadius: 14 }} />
          <h1 style={{ marginTop: 16, fontSize: 34 }}>{house.title}</h1>
          <p className="muted">{house.location} • {house.bedrooms} • Landlord: <b style={{ color: '#342F2A' }}>{house.owner_name}</b></p>
          <hr className="hr" />
          <h3>About</h3><p>{house.desc}</p>
        </div>
        <div>
          {step === 1 && (
            <div className="card card-pad" style={{ position: 'sticky', top: 84 }}>
              <span className="pill" style={{ background: '#F1E6D2', color: '#342F2A', fontSize: 14, padding: '8px 14px' }}>KSH {house.price?.toLocaleString()} / month</span>
              <hr className="hr" />
              <label className="label">Your Phone</label>
              <input placeholder="0712345678" value={phone} onChange={e => setPhone(e.target.value)} className="input" />
              <button onClick={handleBook} className="btn btn-green" style={{ width: '100%', marginTop: 12 }}>Request Booking →</button>
              <button onClick={() => navigate(`/chat?channel=private&to=${house.owner_name}`)} className="btn btn-outline" style={{ width: '100%', marginTop: 8 }}>Chat Landlord 💬</button>
              {msg && <p style={{ color: '#5D6B50', fontWeight: 600 }}>{msg}</p>}
            </div>
          )}
          {step === 2 && (
            <div className="card card-pad" style={{ background: '#F1E6D2', border: '2px solid #C48C4B' }}>
              <p className="eyebrow">Step 2 • Pay Landlord Directly</p>
              <h3 style={{ marginTop: 8 }}>Pay KSH {house.price?.toLocaleString()}</h3>
              <div style={{ background: 'var(--chalk)', borderRadius: 10, padding: 14, marginTop: 12 }}>
                <p style={{ margin: 0 }}>To Till: <b style={{ fontSize: 18 }}>{house.landlord_till || house.landlord_phone || 'Ask landlord in chat'}</b></p>
                <p className="muted" style={{ margin: 0 }}>Name: {house.landlord_mpesa_name || house.owner_name}</p>
                <p className="muted" style={{ margin: '6px 0 0', fontSize: 12 }}>M-Pesa → Buy Goods → Enter Till → Amount → PIN</p>
              </div>
              <label className="label" style={{ marginTop: 14 }}>M-Pesa Code (from SMS)</label>
              <input placeholder="e.g. QK7X8Y..." value={mpesaCode} onChange={e => setMpesaCode(e.target.value)} className="input" style={{ textTransform: 'uppercase' }} />
              <button onClick={handlePaid} className="btn btn-green" style={{ width: '100%', marginTop: 10 }}>I Have Paid →</button>
              <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>Landlord will verify your code and confirm booking.</p>
              {msg && <p style={{ color: '#5D6B50', fontWeight: 600 }}>{msg}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}