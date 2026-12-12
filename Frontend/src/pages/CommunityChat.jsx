import { useEffect, useState, useRef } from 'react';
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
  const bottomRef = useRef(null);

  const loadMessages = () => {
    api.get(`/messages/?channel=${channel}`).then(res => {
      let data = res.data;
      if (channel === 'private' && initialTo) {
        data = data.filter(m => m.receiver_name === initialTo || m.sender_name === initialTo || m.sender_name === user?.username);
      }
      setMessages(data);
    }).catch(() => {});
  };

  useEffect(() => { loadMessages(); }, [channel]);
  useEffect(() => { const i = setInterval(loadMessages, 3000); return () => clearInterval(i); }, [channel]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (!user) { alert('Please login to chat'); return; }
    await api.post('/messages/', { channel, text, receiver_name: channel === 'private' ? initialTo : '' });
    setText('');
    loadMessages();
  };

  if (!user) return <div className="container" style={{ padding: 40 }}><h2>Community Chat 💬</h2><p className="muted">Please login to join the chat.</p></div>;

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 32 }}>
      <p className="eyebrow">CampusNest Community</p>
      <h1 style={{ marginTop: 8, fontSize: 32 }}>Community Chat</h1>
      {initialTo && <p className="muted" style={{ marginTop: 8 }}>Private chat with landlord: <b style={{ color: '#0F2A2E' }}>{initialTo}</b></p>}

      {/* Channel pills - like filter pills in your image */}
      <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap' }}>
        {CHANNELS.map(c => (
          <button
            key={c.id}
            onClick={() => setChannel(c.id)}
            className="btn"
            style={{
              background: channel === c.id ? '#0F2A2E' : 'white',
              color: channel === c.id ? 'white' : '#0F2A2E',
              border: '1px solid #0F2A2E',
              padding: '8px 16px',
              textTransform: 'capitalize'
            }}
          >{c.label}</button>
        ))}
      </div>

      <div className="card" style={{ marginTop: 16, height: 420, display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: 18, background: '#F2EFE8' }}>
          {messages.length === 0 && (
            <div style={{ textAlign: 'center', paddingTop: 60 }}>
              <h3>No messages in #{channel} yet.</h3>
              <p className="muted">Be the first to say hi 👋</p>
            </div>
          )}
          {messages.map(m => {
            const mine = m.sender_name === user.username;
            return (
              <div key={m.id} style={{ marginBottom: 12, display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start', gap: 8 }}>
                {!mine && (
                  <img src={m.sender_pic || `https://ui-avatars.com/api/?name=${m.sender_name}&background=0F2A2E&color=fff`} alt="" style={{ width: 30, height: 30, borderRadius: '50%', objectFit: 'cover' }} />
                )}
                <div style={{
                  maxWidth: '75%', padding: '10px 14px', borderRadius: 14,
                  background: mine ? '#2547F4' : 'white',
                  color: mine ? 'white' : '#0F2A2E',
                  border: '1px solid #D8D3C8',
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

        <form onSubmit={handleSend} style={{ display: 'flex', gap: 8, padding: 12, background: 'white', borderTop: '1px solid #D8D3C8' }}>
          <input value={text} onChange={e => setText(e.target.value)} placeholder={`Message #${channel}...`} className="input" style={{ flex: 1 }} />
          <button type="submit" className="btn btn-blue">Send →</button>
        </form>
      </div>
    </div>
  );
}