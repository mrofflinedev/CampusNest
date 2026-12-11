import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    // Demo login - later we check real admin from backend
    if (form.email === "admin@campusnest.com" && form.password === "admin123") {
      login({ name: "Admin", role: "admin", email: form.email, status: "approved" });
      navigate("/admin");
    } else {
      alert("Wrong admin email or password. Try: admin@campusnest.com / admin123");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold">Admin Login</h1>
      <p className="text-sm text-gray-500 mt-1">Demo: admin@campusnest.com / admin123</p>
      <form onSubmit={submit} className="space-y-3 mt-4">
        <input
          placeholder="Admin Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border p-3 rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full border p-3 rounded"
          required
        />
        <button className="w-full bg-red-700 text-white py-3 rounded font-bold">
          Login as Admin
        </button>
      </form>
    </div>
  );
}