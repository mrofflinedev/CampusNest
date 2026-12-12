import { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfilePic, setUser } = useAuth();
  const [preview, setPreview] = useState(null);
  const [msg, setMsg] = useState('');
  const [till, setTill] = useState(user?.till_number || '');
  const [mpesaName, setMpesaName] = useState(user?.mpesa_name || '');

  if (!user) return <div className="container" style={{ padding: 40 }}><h2>My Profile</h2><p className="muted">Please login.</p></div>;

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    try { await updateProfilePic(file); setMsg('Photo updated ✅'); } catch { setMsg('Upload failed'); }
  };

  const saveTill = async () => {
    try {
      const res = await api.patch(`/users/${user.id}/`, { till_number: till, mpesa_name: mpesaName });
      setUser({ ...user, ...res.data });
      setMsg('M-Pesa Till saved ✅ Students will now pay to this Till.');
    } catch { setMsg('Failed to save Till'); }
  };

  const pic = preview || user.profile_pic_url || user.profile_pic || `https://ui-avatars.com/api/?name=${user.username}&background=0F2A2E&color=fff&size=200`;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48, maxWidth: 560, textAlign: 'center' }}>
      <p className="eyebrow">My Profile</p>
      <div className="card card-pad" style={{ marginTop: 20, padding: 28 }}>
        <img src={pic} alt="" style={{ width: 110, height: 110, borderRadius: '50%', objectFit: 'cover', border: '3px solid #0F2A2E' }} />
        <h2 style={{ marginTop: 12 }}>{user.first_name || user.username}</h2>
        <p className="muted">@{user.username} • {user.role} • {user.email}</p>
        <label className="btn btn-blue" style={{ marginTop: 12, cursor: 'pointer' }}>📸 Upload Photo<input type="file" accept="image/*" onChange={handleFile} style={{ display: 'none' }} /></label>
        {msg && <p style={{ color: '#1E7A4A', fontWeight: 600 }}>{msg}</p>}
      </div>

      {user.role === 'landlord' && (
        <div className="card card-pad" style={{ marginTop: 16, textAlign: 'left' }}>
          <h3>💰 My M-Pesa Payment Details</h3>
          <p className="muted">Students pay DIRECTLY to you. CampusNest never holds your money.</p>
          <label className="label" style={{ marginTop: 14 }}>Till Number</label>
          <input value={till} onChange={e => setTill(e.target.value)} placeholder="e.g. 123456" className="input" />
          <label className="label" style={{ marginTop: 12 }}>M-Pesa Name (as on Till)</label>
          <input value={mpesaName} onChange={e => setMpesaName(e.target.value)} placeholder="e.g. MAMA NJOROGE" className="input" />
          <button onClick={saveTill} className="btn btn-green" style={{ width: '100%', marginTop: 14 }}>Save Till Number →</button>
          <p className="muted" style={{ fontSize: 12, marginTop: 8 }}>If you don't have a Till, students will pay via Send Money to your phone: {user.phone}</p>
        </div>
      )}
    </div>
  );
}