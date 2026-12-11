import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Houses() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [houses, setHouses] = useState([]);
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [selected, setSelected] = useState(null);
  const [phone, setPhone] = useState("");

  useEffect(() => {
    let saved = JSON.parse(localStorage.getItem("houses") || "[]");
    // If no houses yet, seed demo houses so site never looks empty
    if (saved.length === 0) {
      saved = [
        { id: 1, title: "1 Bedroom near TMU Gate", location: "Near TMU Gate", price: 5000, bedrooms: "1 Bedroom", desc: "Water 24/7, WiFi, Security, 3 min to TMU", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800", owner: "Mama Njoroge", landlord: "Mama Njoroge", status: "Approved" },
        { id: 2, title: "Bedsitter in Shauri Yako", location: "Shauri Yako", price: 3500, bedrooms: "Bedsitter", desc: "Quiet, WiFi, Near stage", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800", owner: "Mr. Otieno", landlord: "Mr. Otieno", status: "Approved" },
        { id: 3, title: "Single Room Homa Bay Town", location: "Homa Bay Town", price: 2500, bedrooms: "Single Room", desc: "Near market, Water available", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800", owner: "Homa Bay Hostels", landlord: "Homa Bay Hostels", status: "Approved" },
      ];
      localStorage.setItem("houses", JSON.stringify(saved));
    }
    // Show only Approved + Pending (Admin can hide Rejected)
    setHouses(saved.filter(h => h.status !== "Rejected"));
  }, []);

  const filtered = houses.filter(h => {
    const matchesSearch = (h.title + h.location).toLowerCase().includes(search.toLowerCase());
    const matchesPrice = maxPrice ? h.price <= Number(maxPrice) : true;
    const matchesLoc = locationFilter === "All" ? true : h.location === locationFilter;
    return matchesSearch && matchesPrice && matchesLoc;
  });

  const doBook = () => {
    if (!user) {
      alert("Login as Student first to book!");
      navigate("/login/student");
      return;
    }
    if (user.role && user.role !== "student") {
      alert("Only students can book. Login as student.");
      return;
    }
    const key = `bookings_${user.admission || user.email || "guest"}`;
    const existing = JSON.parse(localStorage.getItem(key) || "[]");
    if (existing.find(b => b.id === selected.id)) {
      alert("You already booked this house!");
      return;
    }
    const booking = {
      id: selected.id,
      title: selected.title,
      location: selected.location,
      price: selected.price,
      status: "Pending",
      studentName: user.name,
      studentAdmission: user.admission,
      studentPhone: phone || user.phone || "Not provided",
      date: new Date().toLocaleDateString(),
    };
    localStorage.setItem(key, JSON.stringify([...existing, booking]));
    alert(`✅ Booked! ${selected.title}\nLandlord ${selected.owner} will see it in Bookings.\nCheck Student Dashboard > My Houses for status.`);
    setSelected(null);
    setPhone("");
    navigate("/student/dashboard");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold">Houses in Homa Bay 🏠</h1>
      <p className="text-gray-500 text-sm">Near Tom Mboya University • {filtered.length} available</p>

      {/* FILTERS */}
      <div className="flex flex-col md:flex-row gap-2 mt-4">
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍 Search e.g. Shauri Yako, Bedsitter..." className="flex-1 border p-2.5 rounded-lg" />
        <select value={locationFilter} onChange={e=>setLocationFilter(e.target.value)} className="border p-2.5 rounded-lg"><option>All</option><option>Homa Bay Town</option><option>Shauri Yako</option><option>Near TMU Gate</option><option>Sindo</option><option>Kendu Bay</option></select>
        <input value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} type="number" placeholder="Max Price KES" className="border p-2.5 rounded-lg w-full md:w-40" />
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-4 mt-4">
        {filtered.map(h=>(
          <div key={h.id} className="bg-white rounded-xl shadow overflow-hidden">
            <img src={h.image} className="w-full h-48 object-cover" alt="" />
            <div className="p-4">
              <p className="font-bold text-lg">{h.title}</p>
              <p className="text-sm text-gray-500">{h.location} • {h.bedrooms}</p>
              <p className="text-green-700 font-bold text-lg">KES {h.price}/month</p>
              <p className="text-sm text-gray-600 mt-1">{h.desc}</p>
              <p className="text-xs text-gray-400 mt-1">Landlord: {h.owner}</p>
              <div className="flex gap-2 mt-3">
                <button onClick={()=>setSelected(h)} className="flex-1 bg-green-700 text-white py-2 rounded-lg font-bold">Book Now →</button>
                <button onClick={()=>navigate("/community-chat")} className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-sm font-bold">Ask in Chat</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filtered.length===0 && <p className="text-center text-gray-500 mt-10">No houses match your filter.</p>}

      {/* BOOKING MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" onClick={()=>setSelected(null)}>
          <div className="bg-white rounded-2xl p-5 max-w-md w-full" onClick={e=>e.stopPropagation()}>
            <img src={selected.image} className="w-full h-40 object-cover rounded-xl" alt="" />
            <h2 className="font-bold text-xl mt-3">{selected.title}</h2>
            <p className="text-gray-500 text-sm">{selected.location} • {selected.bedrooms} • Landlord: {selected.owner}</p>
            <p className="text-green-700 font-bold text-lg mt-1">KES {selected.price}/month</p>
            <p className="text-sm text-gray-600 mt-2">{selected.desc}</p>
            <label className="text-sm font-bold mt-4 block">Your Phone (Landlord will call you)</label>
            <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="e.g. 0712 345 678" className="w-full border p-2.5 rounded-lg mt-1" />
            {!user && <p className="text-sm text-red-500 mt-2">⚠️ You are not logged in. You will be asked to login.</p>}
            {user && <p className="text-sm text-gray-500 mt-2">Booking as: {user.name} ({user.admission})</p>}
            <div className="flex gap-2 mt-4">
              <button onClick={()=>setSelected(null)} className="flex-1 bg-gray-100 py-3 rounded-lg font-bold">Cancel</button>
              <button onClick={doBook} className="flex-1 bg-green-700 text-white py-3 rounded-lg font-bold">Confirm Booking ✓</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}