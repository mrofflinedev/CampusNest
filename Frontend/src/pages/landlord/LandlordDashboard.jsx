import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function LandlordDashboard() {
  const { user } = useAuth();
  const [myHouses, setMyHouses] = useState([]);
  const [myBookings, setMyBookings] = useState([]);

  const load = () => {
    api.get('/houses/').then(r => {
      const mine = r.data.filter(h => h.owner_name === (user?.first_name || user?.username) || h.owner === user?.id);
      setMyHouses(mine);
    });
    api.get('/bookings/').then(r => setMyBookings(r.data));
  };
  useEffect(() => { load(); }, [user]);

  const handleBooking = async (id, status) => {
    await api.patch(`/bookings/${id}/`, { status, payment_status: status === 'Approved' ? 'Paid' : 'Unpaid' });
    load();
  };
  const handleDelete = async (id) => { if (!confirm('Delete this house?')) return; await api.delete(`/houses/${id}/`); load(); };

  const avatar = user?.profile_pic_url || user?.profile_pic || `https://ui-avatars.com/api/?name=${user?.username}&background=342F2A&color=fff&bold=true`;
  const pendingBookings = myBookings.filter(b => b.status === 'Pending').length;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <img src={avatar} alt="" style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover', border: '2px solid #342F2A' }} />
          <div>
            <p className="eyebrow">Landlord Dashboard • Homa Bay</p>
            <h1 style={{ marginTop: 6, fontSize: 36 }}>Hi {user?.first_name || user?.username} 🏠</h1>
            <p className="muted">{user?.phone} • Till: {user?.till_number || 'Not set — add in Profile'} • {user?.email}</p>
          </div>
        </div>
        <Link to="/post-house" className="btn btn-blue">+ Post New House</Link>
      </div>

      <div className="grid-3" style={{ marginTop: 24 }}>
        <div className="card card-pad"><p className="eyebrow">My Houses</p><h1 style={{ marginTop: 8 }}>{myHouses.length}</h1><p className="muted">Listed on CampusNest</p></div>
        <div className="card card-pad"><p className="eyebrow">Booking Requests</p><h1 style={{ marginTop: 8 }}>{myBookings.length}</h1><p className="muted">{pendingBookings} waiting for you</p></div>
        <div className="card card-pad" style={{ background: '#5D6B50', color: 'var(--chalk)' }}><p className="eyebrow" style={{ color: 'var(--chalk)' }}>Approved</p><h1 style={{ marginTop: 8 }}>{myHouses.filter(h => h.status === 'Approved').length}</h1><p style={{ fontSize: 13, opacity: 0.9 }}>Live for students to book</p></div>
      </div>

      <h2 style={{ marginTop: 32 }}>My Houses</h2>
      {myHouses.length === 0 ? (
        <div className="card card-pad" style={{ marginTop: 14, textAlign: 'center', padding: 28 }}>
          <h3>No houses yet.</h3><p className="muted">Post your first house — it goes to admin for approval.</p>
          <Link to="/post-house" className="btn btn-blue" style={{ marginTop: 12 }}>Post House →</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14 }}>
          {myHouses.map(h => (
            <div key={h.id} className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <img src={h.image} alt="" style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 8 }} />
                <div><b>{h.title}</b><p className="muted" style={{ margin: 0 }}>{h.location} • KSH {h.price?.toLocaleString()}</p></div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className={`pill ${h.status === 'Approved' ? 'pill-approved' : h.status === 'Rejected' ? 'pill-rejected' : 'pill-pending'}`}>{h.status}</span>
                <button onClick={() => handleDelete(h.id)} className="btn btn-link" style={{ color: '#A24F41' }}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 style={{ marginTop: 32 }}>Booking Requests + Payments</h2>
      <div className="card card-pad" style={{ marginTop: 14 }}>
        {myBookings.length === 0 && <p className="muted">No booking requests yet.</p>}
        {myBookings.map(b => (
          <div key={b.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, padding: '12px 0', borderBottom: '1px solid #D9CEBF' }}>
            <div>
              <div><b>{b.student_name}</b> → {b.house_title}</div>
              <small>Payment: <b>{b.payment_status || 'Unpaid'}</b> {b.mpesa_code && `• Code: ${b.mpesa_code}`} • {b.student_phone}</small>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {b.payment_status === 'PendingVerification' && <button onClick={() => handleBooking(b.id, 'Approved')} className="btn btn-green" style={{ padding: '7px 12px' }}>Confirm Paid ✅</button>}
              <button onClick={() => handleBooking(b.id, 'Approved')} className="btn btn-outline" style={{ padding: '7px 12px' }}>Approve</button>
              <button onClick={() => handleBooking(b.id, 'Rejected')} className="btn btn-link" style={{ color: '#A24F41' }}>Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}