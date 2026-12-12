import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Resources() {
  const { user } = useAuth();
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({ title: '', course: '', link: '' });
  const [msg, setMsg] = useState('');

  const load = () => api.get('/resources/').then(r => setResources(r.data));
  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) { alert('Login to share resource'); return; }
    await api.post('/resources/', { ...form, shared_by_name: user.first_name || user.username });
    setForm({ title: '', course: '', link: '' });
    setMsg('Resource shared ✅');
    load();
  };

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <p className="eyebrow">Study • Past Papers • Notes</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Study Resources 📚</h1>
      <p className="muted" style={{ marginTop: 8 }}>Shared by students, for students. No selling, just helping.</p>

      <div className="grid-2" style={{ marginTop: 24, alignItems: 'start' }}>
        <form onSubmit={handleSubmit} className="card card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h3>Share a resource</h3>
          <div><label className="label">Title</label><input placeholder="e.g. ICT 101 Past Paper" value={form.title} onChange={e => setForm({...form, title: e.target.value})} required className="input" /></div>
          <div><label className="label">Course</label><input placeholder="e.g. ICT 101" value={form.course} onChange={e => setForm({...form, course: e.target.value})} required className="input" /></div>
          <div><label className="label">Link (Drive / PDF)</label><input placeholder="https://..." value={form.link} onChange={e => setForm({...form, link: e.target.value})} className="input" /></div>
          {msg && <p style={{ color: '#1E7A4A', fontWeight: 600 }}>{msg}</p>}
          <button type="submit" className="btn btn-green" style={{ width: '100%' }}>Share Resource →</button>
          {!user && <p className="muted" style={{ fontSize: 12, textAlign: 'center' }}>Login to share</p>}
        </form>

        <div>
          {resources.length === 0 && <div className="card card-pad" style={{ textAlign: 'center' }}><h3>No resources yet.</h3><p className="muted">Be the first to share!</p></div>}
          {resources.map(r => (
            <div key={r.id} className="card card-pad" style={{ marginBottom: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <div><b>{r.title}</b><p className="muted" style={{ margin: 0 }}>{r.course} • by {r.shared_by_name}</p></div>
              {r.link && <a href={r.link} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '7px 14px', whiteSpace: 'nowrap' }}>Open →</a>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}