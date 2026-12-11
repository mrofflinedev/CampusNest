import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useState, useEffect } from "react";

export default function StudentDashboard() {
  const { user, logout } = useAuth();
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("savedHouses") || "[]");
    setSaved(s);
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-green-700 text-white p-6 rounded-2xl">
        <h1 className="text-2xl font-bold">Karibu, {user?.name || "Student"} 👋</h1>
        <p className="text-green-100 text-sm mt-1">
          {user?.admission ? `Adm No: ${user.admission} • ` : ""}Tom Mboya University • Homa Bay Town
        </p>
        <div className="flex gap-3 mt-4">
          <Link to="/houses" className="bg-white text-green-700 px-4 py-2 rounded-lg font-bold text-sm">Browse Houses</Link>
          <button onClick={logout} className="bg-red-500 text-white px-4 py-2 rounded-lg font-bold text-sm">Logout</button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Link to="/houses" className="bg-white p-5 rounded-xl shadow text-center">
          <p className="text-2xl">🏠</p>
          <p className="font-bold mt-1">Browse Houses</p>
          <p className="text-xs text-gray-500">All Homa Bay Town</p>
        </Link>
        <div className="bg-white p-5 rounded-xl shadow text-center">
          <p className="text-2xl">❤️</p>
          <p className="font-bold mt-1">Saved ({saved.length})</p>
          <p className="text-xs text-gray-500">Your favourites</p>
        </div>
        <a href="https://wa.me/254700000000" target="_blank" rel="noreferrer" className="bg-white p-5 rounded-xl shadow text-center">
          <p className="text-2xl">💬</p>
          <p className="font-bold mt-1">Help / Support</p>
          <p className="text-xs text-gray-500">Chat with CampusNest</p>
        </a>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold text-lg mb-2">Quick Actions</h2>
        <p className="text-sm text-gray-500">Popular areas near campus:</p>
        <div className="flex flex-wrap gap-2 mt-3">
          {["Near Tom Mboya University", "Sofia", "Shauri Yako", "Arujo", "Milimani", "Makongeni"].map(a => (
            <Link key={a} to="/houses" className="bg-gray-100 px-3 py-1.5 rounded-full text-sm">{a}</Link>
          ))}
        </div>
      </div>

      {saved.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-bold text-lg mb-3">Saved Houses</h2>
          {saved.map(h => (
            <div key={h.id} className="flex justify-between border-b py-2">
              <span className="font-medium">{h.title}</span>
              <Link to={`/houses/${h.id}`} className="text-green-700 font-bold text-sm">View →</Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}