import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Home() {
  const [houses, setHouses] = useState([]);

  useEffect(() => {
    api.get('/houses/').then(r => setHouses(r.data.filter(h => h.status === 'Approved').slice(0, 6)));
  }, []);

  return (
    <div>
      {/* HERO */}
      <div className="container" style={{ paddingTop: 48, paddingBottom: 32, textAlign: 'center' }}>
        <p className="eyebrow">Homa Bay • Tom Mboya University</p>
        <h1 style={{ fontSize: 48, lineHeight: 1.1, marginTop: 12 }}>Find your room<br />in Homa Bay.</h1>
        <p className="muted" style={{ maxWidth: 520, margin: '16px auto 0', fontSize: 17 }}>
          Verified houses near campus. No brokers. No fake listings. Pay landlord directly via M-Pesa.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 24, flexWrap: 'wrap' }}>
          <Link to="/houses" className="btn btn-blue" style={{ padding: '12px 24px' }}>Browse Houses →</Link>
          <Link to="/student/register" className="btn btn-outline" style={{ padding: '12px 24px' }}>Join as Student</Link>
        </div>
      </div>

      {/* HOUSES */}
      <div className="container" style={{ paddingBottom: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2>Available Houses</h2>
          <Link to="/houses" className="btn btn-link">View all →</Link>
        </div>
        <div className="grid-3" style={{ marginTop: 16 }}>
          {houses.map(h => (
            <Link key={h.id} to={`/houses/${h.id}`} className="card">
              <img src={h.image} alt={h.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
              <div className="card-pad">
                <span className="pill" style={{ background: '#F1E6D2', color: '#342F2A' }}>KSH {h.price?.toLocaleString()} / month</span>
                <h3 style={{ marginTop: 10 }}>{h.title}</h3>
                <p className="muted">{h.location} • {h.bedrooms}</p>
              </div>
            </Link>
          ))}
          {houses.length === 0 && (
            <div className="card card-pad" style={{ gridColumn: '1 / -1', textAlign: 'center' }}>
              <h3>No houses yet.</h3>
              <p className="muted">Landlords are still posting. Check back soon.</p>
            </div>
          )}
        </div>
      </div>

      {/* HOW PAYING WORKS - KEEP THIS, DELETE COLOUR */}
      <div className="container" style={{ paddingBottom: 48 }}>
        <div className="card card-pad" style={{ padding: 28 }}>
          <p className="eyebrow">How it works</p>
          <h2 style={{ marginTop: 8 }}>Paying rent takes four steps</h2>
          <div className="grid-3" style={{ marginTop: 20 }}>
            <div><h3>1. Browse</h3><p className="muted">Find a verified house near campus.</p></div>
            <div><h3>2. Book</h3><p className="muted">Request the house in 1 tap.</p></div>
            <div><h3>3. Pay via Till</h3><p className="muted">Pay directly to landlord's M-Pesa Till.</p></div>
            <div><h3>4. Confirm</h3><p className="muted">Landlord verifies your M-Pesa code.</p></div>
          </div>
          <Link to="/houses" className="btn btn-green" style={{ marginTop: 20 }}>Start Browsing →</Link>
        </div>
      </div>
    </div>
  );
}