import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PostHouse() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title:"", rent:"", location:"Sofia", type:"Bedsitter", description:"", image:"" });

  const submit = (e) => {
    e.preventDefault();
    const newHouse = { id: Date.now(), ...form, rent: Number(form.rent), status: "pending", views: 0, createdAt: new Date().toISOString() };
    const saved = JSON.parse(localStorage.getItem("myHouses") || "[]");
    saved.push(newHouse);
    localStorage.setItem("myHouses", JSON.stringify(saved));
    // Also add to global houses list for students to see
    const all = JSON.parse(localStorage.getItem("allHouses") || "[]");
    all.push(newHouse);
    localStorage.setItem("allHouses", JSON.stringify(all));
    alert("House posted! Waiting for Admin approval.");
    navigate("/landlord/my-houses");
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow">
      <h1 className="text-2xl font-bold">Post New House</h1>
      <form onSubmit={submit} className="space-y-3 mt-4">
        <input placeholder="Title e.g. Bedsitter near Tom Mboya Gate" onChange={e=>setForm({...form, title:e.target.value})} className="w-full border p-3 rounded" required />
        <div className="grid grid-cols-2 gap-3">
          <input type="number" placeholder="Rent Ksh" onChange={e=>setForm({...form, rent:e.target.value})} className="border p-3 rounded" required />
          <select onChange={e=>setForm({...form, type:e.target.value})} className="border p-3 rounded"><option>Bedsitter</option><option>Single Room</option><option>1 Bedroom</option><option>2 Bedroom</option><option>Hostel</option></select>
        </div>
        <select onChange={e=>setForm({...form, location:e.target.value})} className="w-full border p-3 rounded"><option>Sofia</option><option>Shauri Yako</option><option>Tom Mboya</option><option>Milimani</option><option>Kapsoya</option><option>Elgon View</option></select>
        <input placeholder="Image URL (paste link) - optional" onChange={e=>setForm({...form, image:e.target.value})} className="w-full border p-3 rounded" />
        <textarea placeholder="Description - water, wifi, security..." onChange={e=>setForm({...form, description:e.target.value})} className="w-full border p-3 rounded" rows="4" />
        <button className="w-full bg-green-700 text-white py-3 rounded font-bold">Post House</button>
      </form>
    </div>
  );
}