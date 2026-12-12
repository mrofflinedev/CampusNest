import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [houses, setHouses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    api.get('/houses/').then(r => setHouses(r.data.filter(h => h.status === 'Approved')));
    api.get('/bookings/').then(r => setBookings(r.data.filter(b => b.student_name === user?.username)));
    api.get('/resources/').then(r => setResources(r.data));
  }, [user]);

  const avatar = user?.profile_pic_url || user?.profile_pic || `https://ui-avatars.com/api/?name=${user?.username}&background=342F2A&color=fff&bold=true`;
  const activeBooking = bookings.find(b => b.status === 'Approved') || bookings[0];

  const paymentPill = (b) => {
    if (b.payment_status === 'Paid') return <span className="pill pill-approved">💰 Paid</span>;
    if (b.payment_status === 'PendingVerification') return <span className="pill pill-pending">⏳ Verifying Payment</span>;
    return <span className="pill pill-rejected">Unpaid</span>;
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <img src={avatar} alt="" style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', border: '2px solid #342F2A' }} />
          <div>
            <p className="eyebrow">Student Dashboard • Tom Mboya University</p>
            <h1 style={{ marginTop: 6, fontSize: 36 }}>Hi {user?.first_name || user?.username} 👋</h1>
            <p className="muted">{user?.admission || 'Admission not set'} • {user?.email}</p>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Link to="/houses" className="btn btn-blue">Browse Houses →</Link>
          <Link to="/chat" className="btn btn-outline">Chat 💬</Link>
        </div>
      </div>

      <div className="grid-3" style={{ marginTop: 24 }}>
        <div className="card card-pad"><p className="eyebrow">My Bookings</p><h1 style={{ marginTop: 8 }}>{bookings.length}</h1><p className="muted">{activeBooking ? `Latest: ${activeBooking.status}` : 'No bookings yet'}</p></div>
        <div className="card card-pad"><p className="eyebrow">Available Houses</p><h1 style={{ marginTop: 8 }}>{houses.length}</h1><p className="muted">Verified by admin in Homa Bay</p></div>
        <div className="card card-pad" style={{ background: '#C48C4B' }}><p className="eyebrow" style={{ color: '#342F2A' }}>Cheapest Room</p><h1 style={{ marginTop: 8 }}>{houses.length ? `KSH ${Math.min(...houses.map(h => h.price)).toLocaleString()}` : '—'}</h1><p style={{ fontSize: 13, color: '#342F2A' }}>per month • no broker fee</p></div>
      </div>

      <h2 style={{ marginTop: 32 }}>My Bookings + Payments</h2>
      {bookings.length === 0 ? (
        <div className="card card-pad" style={{ marginTop: 14, textAlign: 'center', padding: 28 }}>
          <h3>No bookings yet.</h3>
          <p className="muted">Find a room you like and request it in 1 tap.</p>
          <Link to="/houses" className="btn btn-blue" style={{ marginTop: 12 }}>Browse Houses →</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14 }}>
          {bookings.map(b => (
            <div key={b.id} className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <b>{b.house_title}</b>
                <p className="muted" style={{ margin: 0 }}>KSH {b.house_price?.toLocaleString()} / month • Till: {b.landlord_till || 'Ask landlord'} {b.mpesa_code && `• Code: ${b.mpesa_code}`}</p>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {paymentPill(b)}
                <span className={`pill ${b.status === 'Approved' ? 'pill-approved' : b.status === 'Rejected' ? 'pill-rejected' : 'pill-pending'}`}>{b.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32 }}>
        <h2>Available Houses</h2>
        <Link to="/houses" className="btn btn-link">View all →</Link>
      </div>
      <div className="grid-3" style={{ marginTop: 14 }}>
        {houses.slice(0, 3).map(h => (
          <Link key={h.id} to={`/houses/${h.id}`} className="card">
            <img src={h.image} alt={h.title} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
            <div className="card-pad">
              <span className="pill" style={{ background: '#F1E6D2', color: '#342F2A' }}>KSH {h.price?.toLocaleString()} / month</span>
              <h3 style={{ marginTop: 10 }}>{h.title}</h3>
              <p className="muted">{h.location} • {h.bedrooms}</p>
            </div>
          </Link>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32 }}>
        <h2>Latest Resources</h2>
        <Link to="/resources" className="btn btn-link">View all →</Link>
      </div>
      <div className="card card-pad" style={{ marginTop: 14 }}>
        {resources.slice(0, 3).map(r => (
          <div key={r.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #D9CEBF' }}>
            <div><b>{r.title}</b><p className="muted" style={{ margin: 0 }}>{r.course} • by {r.shared_by_name}</p></div>
            {r.link && <a href={r.link} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '6px 12px' }}>Open →</a>}
          </div>
        ))}
        {resources.length === 0 && <p className="muted">No resources yet.</p>}
      </div>
    </div>
  );
}