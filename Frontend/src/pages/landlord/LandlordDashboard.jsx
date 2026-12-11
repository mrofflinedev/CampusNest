import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function LandlordDashboard() {
  const { user } = useAuth();
  const [houses, setHouses] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("myHouses") || "[]");
    setHouses(saved);
  }, []);

  const totalViews = houses.reduce((sum, h) => sum + (h.views || 0), 0);
  const approved = houses.filter(h => h.status === "approved").length;
  const pending = houses.filter(h => h.status !== "approved").length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">Welcome, {user?.name || "Landlord"} 👋</h1>
          <p className="text-gray-500">Manage your houses, bookings & payments</p>
        </div>
        <Link to="/landlord/post-house" className="bg-green-700 text-white px-4 py-2 rounded-lg font-bold">+ Post New House</Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow text-center"><p className="text-3xl font-bold">{houses.length}</p><p className="text-gray-500 text-sm">Total Houses</p></div>
        <div className="bg-white p-4 rounded-xl shadow text-center"><p className="text-3xl font-bold text-green-600">{approved}</p><p className="text-gray-500 text-sm">Approved</p></div>
        <div className="bg-white p-4 rounded-xl shadow text-center"><p className="text-3xl font-bold text-orange-500">{pending}</p><p className="text-gray-500 text-sm">Pending</p></div>
        <div className="bg-white p-4 rounded-xl shadow text-center"><p className="text-3xl font-bold text-blue-600">{totalViews}</p><p className="text-gray-500 text-sm">Total Views</p></div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <Link to="/landlord/my-houses" className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
          <h3 className="font-bold text-lg">🏠 My Houses</h3>
          <p className="text-gray-500 text-sm">View, edit and delete your listings</p>
        </Link>
        <Link to="/landlord/post-house" className="bg-white p-6 rounded-xl shadow hover:shadow-lg">
          <h3 className="font-bold text-lg">➕ Post House</h3>
          <p className="text-gray-500 text-sm">Add a new bedsitter, single room or 1 bedroom</p>
        </Link>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold text-lg mb-3">Recent Houses</h2>
        {houses.length === 0 ? (
          <p className="text-gray-500">No houses yet. <Link to="/landlord/post-house" className="text-green-700 font-bold">Post your first house</Link></p>
        ) : houses.slice(0,3).map(h => (
          <div key={h.id} className="flex justify-between border-b py-3">
            <div><p className="font-bold">{h.title}</p><p className="text-sm text-gray-500">{h.location} • Ksh {h.rent}</p></div>
            <span className={`px-2 py-1 rounded text-xs font-bold ${h.status === "approved" ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>{h.status || "pending"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}