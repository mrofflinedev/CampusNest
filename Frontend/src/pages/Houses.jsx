import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Houses() {
  const [houses, setHouses] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    api.get('/houses/').then(r => setHouses(r.data.filter(h => h.status === 'Approved')));
  }, []);

  const filtered = houses.filter(h => {
    const matchesSearch = (h.title + ' ' + h.location).toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === 'All' || h.bedrooms === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 48 }}>
      <p className="eyebrow">Homa Bay • Tom Mboya University</p>
      <h1 style={{ marginTop: 10 }}>Find a room that fits your life.</h1>
      <p className="muted" style={{ marginTop: 10, maxWidth: 520 }}>
        All houses below are admin-verified. Price is per month. Walk time is to campus.
      </p>

      {/* Filters - like your image: clean search + pills */}
      <div style={{ display: 'flex', gap: 10, marginTop: 24, flexWrap: 'wrap' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search — e.g. Sunshine, Homa Bay Town..."
          className="input"
          style={{ maxWidth: 340 }}
        />
        {['All', 'Single Room', 'Bedsitter', '1 Bedroom', '2 Bedroom'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="btn"
            style={{
              background: filter === f ? '#342F2A' : 'var(--chalk)',
              color: filter === f ? 'var(--chalk)' : '#342F2A',
              border: '1px solid #342F2A',
              padding: '10px 16px'
            }}
          >{f}</button>
        ))}
      </div>

      <p className="muted" style={{ marginTop: 16 }}>{filtered.length} houses found</p>

      {filtered.length === 0 && (
        <div className="card card-pad" style={{ textAlign: 'center', marginTop: 16 }}>
          <h3>No houses match that search.</h3>
          <p className="muted">Try clearing search or checking another type.</p>
        </div>
      )}

      <div className="grid-3" style={{ marginTop: 16 }}>
        {filtered.map(h => (
          <Link key={h.id} to={`/houses/${h.id}`} className="card">
            <img src={h.image} alt={h.title} style={{ width: '100%', height: 190, objectFit: 'cover' }} />
            <div className="card-pad">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="pill" style={{ background: '#F1E6D2', color: '#342F2A' }}>KSH {h.price?.toLocaleString()} / month</span>
                <span className="pill pill-approved">● Available</span>
              </div>
              <h3 style={{ marginTop: 12 }}>{h.title}</h3>
              <p className="muted">{h.location} • {h.bedrooms}</p>
              <p className="muted" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{h.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 14 }}>
                <small>By <b>{h.owner_name}</b></small>
                <span className="btn btn-blue" style={{ padding: '8px 14px' }}>View →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}