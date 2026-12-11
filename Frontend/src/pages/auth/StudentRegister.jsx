import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const LOCATIONS = ["Arujo","Sofia","Makongeni","Shauri Yako","Site","Town Centre / CBD","Milimani","Asego","Near Tom Mboya University","Kalanya","Marindi","Hospital Area","Market Area","Other"];

export default function StudentRegister() {
  const navigate = useNavigate(); const { login } = useAuth();
  const [form, setForm] = useState({ name:"", admissionNumber:"", phone:"", yearOfStudy:"1", course:"", residenceLocation:"Near Tom Mboya University", password:"" });
  const handle = (e) => setForm({...form, [e.target.name]: e.target.value});
  const submit = (e) => {
    e.preventDefault();
    // Later: POST /api/auth/student/register/ -> Backend creates pending user
    const newUser = { ...form, role:"student", status:"pending" };
    login(newUser); // For now frontend-only, goes to pending screen
    navigate("/houses");
  };
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold">Student Register</h1>
      <p className="text-sm text-gray-500 mb-4">Account needs Admin approval</p>
      <form onSubmit={submit} className="space-y-3">
        <input name="name" onChange={handle} placeholder="Full Name *" className="w-full border p-3 rounded" required />
        <input name="admissionNumber" onChange={handle} placeholder="Admission Number * e.g. TMA/2024/001" className="w-full border p-3 rounded" required />
        <input name="phone" onChange={handle} placeholder="Phone * e.g. 0722..." className="w-full border p-3 rounded" required />
        <select name="yearOfStudy" value={form.yearOfStudy} onChange={handle} className="w-full border p-3 rounded">
          <option value="1">Year 1</option><option value="2">Year 2</option><option value="3">Year 3</option><option value="4">Year 4</option>
        </select>
        <input name="course" onChange={handle} placeholder="Course * e.g. BSc IT" className="w-full border p-3 rounded" required />
        <label className="text-sm font-bold">Residing Place *</label>
        <select name="residenceLocation" value={form.residenceLocation} onChange={handle} className="w-full border p-3 rounded">
          {LOCATIONS.map(l=><option key={l} value={l}>{l}</option>)}
        </select>
        <input type="password" name="password" onChange={handle} placeholder="Password *" className="w-full border p-3 rounded" required />
        <button className="w-full bg-green-700 text-white py-3 rounded font-bold">Register as Student - Wait for Approval</button>
      </form>
      <p className="text-sm mt-3">Already have account? <Link to="/login" className="text-green-700 font-bold">Login</Link></p>
      <p className="text-sm">Are you a Landlord? <Link to="/landlord/register" className="text-green-700 font-bold">Register as Landlord</Link></p>
    </div>
  );
}