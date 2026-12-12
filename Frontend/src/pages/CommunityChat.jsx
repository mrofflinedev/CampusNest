import { useCallback, useEffect, useState, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const CHANNELS = [
  { id: 'general', label: 'General' },
  { id: 'houses', label: 'Houses' },
  { id: 'resources', label: 'Resources' },
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'private', label: 'Private' },
];

export default function CommunityChat() {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const initialChannel = searchParams.get('channel') || 'general';
  const initialTo = searchParams.get('to') || '';

  const [channel, setChannel] = useState(initialChannel);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  const loadMessages = useCallback(async () => {
    if (!user) return;
    try {
      const res = await api.get(`/messages/?channel=${channel}`);
      let data = res.data;
      if (channel === 'private' && initialTo) {
        data = data.filter(m => m.receiver_name === initialTo || m.sender_name === initialTo);
      }
      setMessages(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Could not load chat messages.');
    }
  }, [channel, initialTo, user]);

  useEffect(() => { loadMessages(); }, [loadMessages]);
  useEffect(() => { const i = setInterval(loadMessages, 3000); return () => clearInterval(i); }, [loadMessages]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (!user) { alert('Please login to chat'); return; }
    try {
      await api.post('/messages/', { channel, text, receiver_name: channel === 'private' ? initialTo : '' });
      setText('');
      await loadMessages();
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Could not send your message.');
    }
  };

  if (!user) return <div className="container" style={{ padding: 40 }}><h2>Community Chat 💬</h2><p className="muted">Please login to join the chat.</p></div>;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 32 }}>
      <p className="eyebrow">CampusNest Community</p>
      <h1 style={{ marginTop: 8, fontSize: 32 }}>Community Chat</h1>
      {initialTo && <p className="muted" style={{ marginTop: 8 }}>Private chat with landlord: <b style={{ color: '#342F2A' }}>{initialTo}</b></p>}
      {error && <p className="error-text" role="alert" style={{ marginTop: 12 }}>{error}</p>}

      {/* Channel pills - like filter pills in your image */}
      <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap' }}>
        {CHANNELS.map(c => (
          <button
            key={c.id}
            onClick={() => setChannel(c.id)}
            className="btn"
            style={{
              background: channel === c.id ? '#342F2A' : 'var(--chalk)',
              color: channel === c.id ? 'var(--chalk)' : '#342F2A',
              border: '1px solid #342F2A',
              padding: '8px 16px',
              textTransform: 'capitalize'
            }}
          >{c.label}</button>
        ))}
      </div>

      <div className="card" style={{ marginTop: 16, height: 420, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: 18, background: '#F5F0E7' }}>
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', paddingTop: 60 }}>
              <h3>No messages in #{channel} yet.</h3>
              <p className="muted">Be the first to say hi 👋</p>
            </div>
          )}
          {messages.map(m => {
            const mine = Number(m.sender_id) === Number(user.id);
            return (
              <div key={m.id} style={{ marginBottom: 12, display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', gap: 8 }}>
                {!mine && (
                  <img src={m.sender_pic || `https://ui-avatars.com/api/?name=${m.sender_name}&background=342F2A&color=fff`} alt="" style={{ width: 30, height: 30, borderRadius: '50%', objectFit: 'cover' }} />
                )}
                <div style={{
                  maxWidth: '75%', padding: '10px 14px', borderRadius: 14,
                  background: mine ? '#A45D45' : 'var(--chalk)',
                  color: mine ? 'var(--chalk)' : '#342F2A',
                  border: '1px solid #D9CEBF',
                  borderBottomRightRadius: mine ? 4 : 14,
                  borderBottomLeftRadius: mine ? 14 : 4
                }}>
                  {!mine && <small style={{ display: 'block', fontWeight: 700, fontSize: 11, opacity: 0.7 }}>{m.sender_name}</small>}
                  <span style={{ fontSize: 14 }}>{m.text}</span>
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={handleSend} style={{ display: 'flex', gap: 8, padding: 12, background: 'var(--chalk)', borderTop: '1px solid #D9CEBF' }}>
          <input value={text} onChange={e => setText(e.target.value)} placeholder={`Message #${channel}...`} className="input" style={{ flex: 1 }} />
          <button type="submit" className="btn btn-blue">Send →</button>
        </form>
      </div>
    </div>
  );
}