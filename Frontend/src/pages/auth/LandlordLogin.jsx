import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LandlordLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!phone || !password) { alert("Enter phone and password"); return; }

    // For demo: any landlord can login. In real backend we will verify.
    // Check if registered before
    const savedUsers = JSON.parse(localStorage.getItem("landlords") || "[]");
    const found = savedUsers.find(u => u.phone === phone);

    const userData = {
      name: found?.name || "Landlord",
      phone,
      role: "landlord",
    };

    login(userData);
    alert("Welcome back, Landlord!");
    navigate("/landlord/dashboard");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow mt-6">
      <h1 className="text-2xl font-bold text-center">Login as Landlord 🏠</h1>
      <p className="text-center text-gray-500 text-sm mt-1">Homa Bay Town • Tom Mboya University</p>

      <form onSubmit={handleLogin} className="space-y-3 mt-5">
        <input type="tel" placeholder="Phone e.g. 0722123456" value={phone} onChange={e=>setPhone(e.target.value)} className="w-full border p-3 rounded-lg" required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full border p-3 rounded-lg" required />
        <button type="submit" className="w-full bg-green-700 text-white py-3 rounded-lg font-bold">Login as Landlord</button>
      </form>

      <div className="text-center mt-4 text-sm space-y-1">
        <p>No account? <Link to="/register/landlord" className="text-green-700 font-bold">Register as Landlord</Link></p>
        <p><Link to="/login/student" className="text-blue-600">Login as Student instead</Link></p>
      </div>

      <p className="text-center text-xs text-gray-400 mt-4">Demo: Use any phone + any password to login</p>
    </div>
  );
}