import { useState } from "react";

const ALL_LOCATIONS = [
  "Arujo","Sofia","Makongeni","Shauri Yako","Site","Town Centre / CBD","Milimani","Asego","Boma Yangu Estate","A Thousand Streets",
  "Macedonia","Arunda","Pedo","Kodoyo Junction","Misita","Rang'wena","Got Rabuor","C19 / Rongo Road Corridor","Sango","Lala","Masawa","Masakla","Otaro","PAG Area","Kabunde","Kanyabala","Rodi Kopany","Marucha","Odoyo","Awino","Mbita Gingo",
  "Near Tom Mboya University","Kalanya","Nyalkinyo","Marindi","Olare","Kogelo","Nyandiwa","Kabonyo","Kendu Bay Road","Lake View","Posta Area","Hospital Area","Market Area",
  "Homa Bay Central Ward","Homa Bay Arujo Ward","Homa Bay West Ward","Homa Bay East Ward",
  "Tom Mboya University Hostels","Georg Estate","K'Ocholla Hostels","Mama Abiola's Residential Complex","Oliben Hostels","Ruma Ladies Hostel",
];

export default function PostHouse({ onAddHouse }) {
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Sofia");
  const [type, setType] = useState("Bedsitter");
  const [rent, setRent] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !rent || !phone) return alert("Please fill Title, Rent and Phone");
    
    onAddHouse({
      id: Date.now(),
      title,
      location,
      type,
      rent: Number(rent),
      rooms: type === "1 Bedroom" ? 2 : 1,
      phone,
      image: image || "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600",
    });
    alert("House posted! Students can now see it in " + location);
    setTitle(""); setRent(""); setPhone(""); setImage("");
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">Post Your House - Landlord</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="e.g. Bedsitter near Sofia" className="border p-3 rounded-lg" />
        
        <label className="text-sm font-bold">Location:</label>
        <select value={location} onChange={(e)=>setLocation(e.target.value)} className="border p-3 rounded-lg bg-white">
          {ALL_LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
        </select>

        <label className="text-sm font-bold">House Type:</label>
        <select value={type} onChange={(e)=>setType(e.target.value)} className="border p-3 rounded-lg bg-white">
          <option>Single</option><option>Bedsitter</option><option>1 Bedroom</option><option>2 Bedroom</option>
        </select>

        <input value={rent} onChange={(e)=>setRent(e.target.value)} type="number" placeholder="Rent per month e.g. 5000" className="border p-3 rounded-lg" />
        <input value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Your Phone / WhatsApp e.g. 0722..." className="border p-3 rounded-lg" />
        <input value={image} onChange={(e)=>setImage(e.target.value)} placeholder="Image link (optional)" className="border p-3 rounded-lg" />

        <button className="bg-green-700 text-white py-3 rounded-lg font-bold">Post House</button>
      </form>
    </div>
  );
}