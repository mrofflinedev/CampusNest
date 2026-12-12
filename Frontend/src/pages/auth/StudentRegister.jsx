import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { RESIDENCE_LOCATION_GROUPS } from '../../utils/locations';

export default function StudentRegister() {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    admission: '',
    phone: '',
    year_of_study: '',
    location: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register({ ...form, role: 'student' });
      setSubmitted(true);
    } catch (err) {
      setError(JSON.stringify(err.response?.data || err.message || 'Registration failed'));
    }
  };

  return (
    <div className="container" style={{ paddingTop: 48, paddingBottom: 48, maxWidth: 480 }}>
      <p className="eyebrow">Join Free • Student</p>
      <h1 style={{ marginTop: 8, fontSize: 36 }}>Create student account</h1>
      <p className="muted" style={{ marginTop: 8 }}>Find a verified room near Tom Mboya University.</p>
      <form onSubmit={handleSubmit} className="card card-pad" style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <label className="label" htmlFor="account-role">Account type</label>
          <select id="account-role" value="student" onChange={() => navigate('/landlord/register')} className="input">
            <option value="student">Student</option>
            <option value="landlord">Landlord</option>
          </select>
        </div>
        <div><label className="label" htmlFor="full_name">Full Name</label><input id="full_name" name="full_name" value={form.full_name} onChange={handleChange} required className="input" placeholder="e.g. Collins Wawire" /></div>
        <div><label className="label" htmlFor="admission">Admission Number</label><input id="admission" name="admission" value={form.admission} onChange={handleChange} required className="input" placeholder="e.g. TMU/BSC/123/2024" /></div>
        <div><label className="label" htmlFor="phone">Phone Number</label><input id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange} required className="input" placeholder="0712345678" /></div>
        <div>
          <label className="label" htmlFor="year_of_study">Year of Study</label>
          <select id="year_of_study" name="year_of_study" value={form.year_of_study} onChange={handleChange} required className="input">
            <option value="">Select your year</option>
            {[1, 2, 3, 4, 5, 6].map((year) => <option key={year} value={`Year ${year}`}>Year {year}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="location">Place of Residence</label>
          <select id="location" name="location" value={form.location} onChange={handleChange} required className="input">
            <option value="">Select your residence</option>
            {RESIDENCE_LOCATION_GROUPS.map((group) => (
              <optgroup key={group.label} label={group.label}>
                {group.locations.map((location) => <option key={location} value={location}>{location}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        <div><label className="label" htmlFor="email">Email</label><input id="email" name="email" type="email" value={form.email} onChange={handleChange} required className="input" placeholder="you@gmail.com" /></div>
        <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" value={form.password} onChange={handleChange} required minLength={6} className="input" placeholder="Min 6 characters" /></div>
        {error && <p className="error-text">{error}</p>}
        {submitted && (
          <p role="status" style={{ color: '#5D6B50', fontWeight: 600 }}>
            Registration received. Your account is pending admin approval; you can log in after it is approved.
          </p>
        )}
        <button type="submit" className="btn btn-blue" style={{ width: '100%' }} disabled={submitted}>
          {submitted ? 'Awaiting Admin Approval' : 'Create Account →'}
        </button>
        <p className="muted" style={{ textAlign: 'center', fontSize: 13 }}>Already have account? <Link to="/student/login" style={{ color: '#A45D45', fontWeight: 700 }}>Login</Link></p>
      </form>
    </div>
  );
}
