import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [houses, setHouses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);

  const load = () => {
    api.get('/houses/').then(r => setHouses(r.data));
    api.get('/bookings/').then(r => setBookings(r.data));
    api.get('/users/').then(r => setUsers(r.data));
  };
  useEffect(() => { load(); }, []);

  const updateHouse = async (id, status) => { await api.patch(`/houses/${id}/`, { status }); load(); };

  const pending = houses.filter(h => h.status === 'Pending').length;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <p className="eyebrow">Admin Control • CampusNest</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Admin Dashboard 🛡️</h1>
      <p className="muted">Logged in as <b style={{ color: '#0F2A2E' }}>{user?.username} ({user?.role})</b> • You approve houses and manage bookings.</p>

      <div className="grid-3" style={{ marginTop: 24 }}>
        <div className="card card-pad"><p className="eyebrow">Total Houses</p><h1 style={{ marginTop: 8 }}>{houses.length}</h1><p className="muted">{pending} pending approval</p></div>
        <div className="card card-pad"><p className="eyebrow">Total Bookings</p><h1 style={{ marginTop: 8 }}>{bookings.length}</h1><p className="muted">Across all houses</p></div>
        <div className="card card-pad" style={{ background: '#FFC91F' }}><p className="eyebrow">Total Users</p><h1 style={{ marginTop: 8 }}>{users.length}</h1><p style={{ fontSize: 13 }}>Students + Landlords</p></div>
      </div>

      <h2 style={{ marginTop: 32 }}>Pending Houses — Needs Your Approval</h2>
      {houses.filter(h => h.status === 'Pending').length === 0 && <div className="card card-pad" style={{ marginTop: 14 }}><p className="muted">✅ No pending houses. All clear!</p></div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14 }}>
        {houses.filter(h => h.status === 'Pending').map(h => (
          <div key={h.id} className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <img src={h.image} alt="" style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 8 }} />
              <div><b>{h.title}</b><p className="muted" style={{ margin: 0 }}>{h.location} • KSH {h.price?.toLocaleString()} • By {h.owner_name}</p></div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => updateHouse(h.id, 'Approved')} className="btn btn-green">Approve</button>
              <button onClick={() => updateHouse(h.id, 'Rejected')} className="btn btn-outline">Reject</button>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: 32 }}>All Houses</h2>
      <div className="card card-pad" style={{ marginTop: 14 }}>
        {houses.map(h => (
          <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #D8D3C8' }}>
            <span><b>{h.title}</b> <span className="muted">• {h.location} • {h.owner_name}</span></span>
            <span className={`pill ${h.status === 'Approved' ? 'pill-approved' : h.status === 'Rejected' ? 'pill-rejected' : 'pill-pending'}`}>{h.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}