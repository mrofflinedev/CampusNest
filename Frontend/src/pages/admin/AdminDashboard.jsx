import { useEffect, useState } from 'react';
import api from '../../api/axios';
import { useAuth } from '../../context/AuthContext';

export default function AdminDashboard() {
  const { user } = useAuth();
  const [houses, setHouses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const [houseResponse, bookingResponse, userResponse] = await Promise.all([
        api.get('/houses/'),
        api.get('/bookings/'),
        api.get('/users/'),
      ]);
      setHouses(houseResponse.data);
      setBookings(bookingResponse.data);
      setUsers(userResponse.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Could not load admin data.');
    }
  };
  useEffect(() => { load(); }, []);

  const updateHouse = async (id, status) => { await api.patch(`/houses/${id}/`, { status }); load(); };
  const approveUser = async (id) => {
    try {
      await api.post(`/users/${id}/approve/`);
      await load();
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Could not approve this account.');
    }
  };

  const pending = houses.filter(h => h.status === 'Pending').length;
  const pendingUsers = users.filter(account => ['student', 'landlord'].includes(account.role) && !account.is_approved);

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <p className="eyebrow">Admin Control • CampusNest</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Admin Dashboard 🛡️</h1>
      <p className="muted">Logged in as <b style={{ color: '#342F2A' }}>{user?.username} ({user?.role})</b> • You approve houses and manage bookings.</p>
      {error && <p className="error-text" role="alert" style={{ marginTop: 16 }}>{error}</p>}

      <div className="grid-3" style={{ marginTop: 24 }}>
        <div className="card card-pad"><p className="eyebrow">Total Houses</p><h1 style={{ marginTop: 8 }}>{houses.length}</h1><p className="muted">{pending} pending approval</p></div>
        <div className="card card-pad"><p className="eyebrow">Total Bookings</p><h1 style={{ marginTop: 8 }}>{bookings.length}</h1><p className="muted">Across all houses</p></div>
        <div className="card card-pad" style={{ background: '#C48C4B' }}><p className="eyebrow">Total Users</p><h1 style={{ marginTop: 8 }}>{users.length}</h1><p style={{ fontSize: 13 }}>Students + Landlords</p></div>
      </div>

      <h2 style={{ marginTop: 32 }}>Accounts — Needs Your Approval</h2>
      {pendingUsers.length === 0 && <div className="card card-pad" style={{ marginTop: 14 }}><p className="muted">No student or landlord accounts are waiting for approval.</p></div>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14 }}>
        {pendingUsers.map(account => (
          <div key={account.id} className="card card-pad" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <b>{[account.first_name, account.last_name].filter(Boolean).join(' ') || account.username}</b>
              <p className="muted" style={{ margin: 0 }}>
                {account.role} • {account.email} • {account.location}
                {account.role === 'student' && ` • ${account.admission} • ${account.year_of_study} • ${account.phone}`}
                {account.role === 'landlord' && ` • ID: ${account.id_number} • ${account.property_name}`}
              </p>
            </div>
            <button onClick={() => approveUser(account.id)} className="btn btn-green">Approve Account</button>
          </div>
        ))}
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
          <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #D9CEBF' }}>
            <span><b>{h.title}</b> <span className="muted">• {h.location} • {h.owner_name}</span></span>
            <span className={`pill ${h.status === 'Approved' ? 'pill-approved' : h.status === 'Rejected' ? 'pill-rejected' : 'pill-pending'}`}>{h.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}