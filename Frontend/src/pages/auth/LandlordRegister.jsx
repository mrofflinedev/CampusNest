import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LandlordRegister() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState({ name:"", phone:"", password:"" });

  const handleRegister = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.password) { alert("Fill all fields"); return; }

    const saved = JSON.parse(localStorage.getItem("landlords") || "[]");
    saved.push({ name: form.name, phone: form.phone });
    localStorage.setItem("landlords", JSON.stringify(saved));

    login({ name: form.name, phone: form.phone, role: "landlord" });
    alert("Account created! Welcome to CampusNest");
    navigate("/landlord/dashboard");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow mt-6">
      <h1 className="text-2xl font-bold text-center">Register as Landlord</h1>
      <p className="text-center text-gray-500 text-sm mt-1">List your houses in Homa Bay Town</p>
      <form onSubmit={handleRegister} className="space-y-3 mt-5">
        <input placeholder="Full Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} className="w-full border p-3 rounded-lg" required />
        <input type="tel" placeholder="Phone e.g. 0722123456" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} className="w-full border p-3 rounded-lg" required />
        <input type="password" placeholder="Create Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} className="w-full border p-3 rounded-lg" required />
        <button type="submit" className="w-full bg-green-700 text-white py-3 rounded-lg font-bold">Create Landlord Account</button>
      </form>
      <p className="text-center mt-4 text-sm">Already have account? <Link to="/login/landlord" className="text-green-700 font-bold">Login</Link></p>
    </div>
  );
}