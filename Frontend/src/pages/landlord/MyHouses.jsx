import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function MyHouses() {
  const [houses, setHouses] = useState([]);

  useEffect(() => {
    setHouses(JSON.parse(localStorage.getItem("myHouses") || "[]"));
  }, []);

  const deleteHouse = (id) => {
    if (!confirm("Delete this house?")) return;
    const updated = houses.filter(h => h.id !== id);
    setHouses(updated);
    localStorage.setItem("myHouses", JSON.stringify(updated));
  };

  if (houses.length === 0) return (
    <div className="text-center py-10">
      <p className="text-xl">No houses yet</p>
      <Link to="/landlord/post-house" className="bg-green-700 text-white px-4 py-2 rounded inline-block mt-3">Post House</Link>
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">My Houses ({houses.length})</h1>
      <div className="grid md:grid-cols-3 gap-4">
        {houses.map(h => (
          <div key={h.id} className="bg-white rounded-xl shadow overflow-hidden">
            <img src={h.image || "https://via.placeholder.com/400x200?text=No+Image"} className="w-full h-40 object-cover" alt="" />
            <div className="p-4">
              <h3 className="font-bold">{h.title}</h3>
              <p className="text-sm text-gray-500">{h.location} • Ksh {h.rent}/month</p>
              <p className="text-xs mt-1">👁 {h.views || 0} views • Status: <b>{h.status || "pending"}</b></p>
              <div className="flex gap-2 mt-3">
                <Link to={`/houses/${h.id}`} className="bg-blue-600 text-white px-3 py-1 rounded text-sm">View</Link>
                <button onClick={() => deleteHouse(h.id)} className="bg-red-600 text-white px-3 py-1 rounded text-sm">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}