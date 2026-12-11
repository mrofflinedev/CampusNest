import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const ALL_LOCATIONS = [
  "Arujo","Sofia","Makongeni","Shauri Yako","Site","Town Centre / CBD","Milimani","Asego","Boma Yangu Estate","A Thousand Streets",
  "Macedonia","Arunda","Pedo","Kodoyo Junction","Misita","Rang'wena","Got Rabuor","C19 / Rongo Road Corridor","Sango","Lala","Masawa","Masakla","Otaro","PAG Area","Kabunde","Kanyabala","Rodi Kopany","Marucha","Odoyo","Awino","Mbita Gingo",
  "Near Tom Mboya University","Kalanya","Nyalkinyo","Marindi","Olare","Kogelo","Nyandiwa","Kabonyo","Kendu Bay Road","Lake View","Posta Area","Hospital Area","Market Area",
  "Homa Bay Central Ward","Homa Bay Arujo Ward","Homa Bay West Ward","Homa Bay East Ward",
  "Tom Mboya University Hostels","Georg Estate","K'Ocholla Hostels","Mama Abiola's Residential Complex","Oliben Hostels","Ruma Ladies Hostel",
];

const DEFAULT_HOUSES = [
  { id: 1, title: "Bedsitter near Tom Mboya Gate", rent: 5000, location: "Near Tom Mboya University", type: "Bedsitter", rooms: 1, phone: "0722123456", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600", status: "approved" },
  { id: 2, title: "Single Room - Sofia", rent: 3500, location: "Sofia", type: "Single Room", rooms: 1, phone: "0712345678", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600", status: "approved" },
  { id: 3, title: "1 Bedroom - Milimani", rent: 8000, location: "Milimani", type: "1 Bedroom", rooms: 2, phone: "0700111222", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600", status: "approved" },
  { id: 4, title: "Bedsitter - Shauri Yako", rent: 4500, location: "Shauri Yako", type: "Bedsitter", rooms: 1, phone: "0733445566", image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600", status: "approved" },
  { id: 5, title: "Hostel Room - Georg Estate", rent: 4000, location: "Georg Estate", type: "Hostel", rooms: 1, phone: "0722999888", image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600", status: "approved" },
];

function toWhatsApp(phone) {
  if (!phone) return "";
  let p = phone.replace(/\s+/g, "").replace("+", "");
  if (p.startsWith("0")) p = "254" + p.slice(1);
  return p;
}

export default function Houses({ houses: housesProp }) {
  const [houses, setHouses] = useState(housesProp || []);
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");

  useEffect(() => {
    if (housesProp) { setHouses(housesProp); return; }
    const saved = JSON.parse(localStorage.getItem("allHouses") || "[]");
    setHouses([...DEFAULT_HOUSES, ...saved]);
  }, [housesProp]);

  const filteredHouses = (houses || []).filter((h) => {
    const matchLocation = selectedLocation === "All" || h.location === selectedLocation;
    const matchPrice = maxPrice === "All" || h.rent <= Number(maxPrice);
    return matchLocation && matchPrice;
  });

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Houses in Homa Bay Town</h1>
      
      <div className="mb-6 bg-white p-4 rounded-xl shadow flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <label className="block text-sm font-bold mb-1">Select Location in Homa Bay Town:</label>
          <select value={selectedLocation} onChange={(e)=>setSelectedLocation(e.target.value)} className="w-full border p-3 rounded-lg bg-white">
            <option value="All">All Locations in Homa Bay Town ({houses.length} houses)</option>
            {ALL_LOCATIONS.map((loc) => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-bold mb-1">Max Price per Month:</label>
          <select value={maxPrice} onChange={(e)=>setMaxPrice(e.target.value)} className="w-full border p-3 rounded-lg bg-white">
            <option value="All">Any Price</option>
            <option value="3000">Below KSh 3,000</option>
            <option value="4000">Below KSh 4,000</option>
            <option value="5000">Below KSh 5,000</option>
            <option value="8000">Below KSh 8,000</option>
            <option value="10000">Below KSh 10,000</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-gray-500 mb-4">Showing {filteredHouses.length} house(s) {selectedLocation !== "All" ? `in ${selectedLocation}` : "in Homa Bay Town"} {maxPrice !== "All" ? `below KSh ${maxPrice}` : ""}</p>

      <div className="grid md:grid-cols-3 gap-4">
        {filteredHouses.map((h) => {
          const waNumber = toWhatsApp(h.phone);
          const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(`Hi, I saw your house on CampusNest - ${h.title} in ${h.location} for KSh ${h.rent}. Is it still available?`)}`;
          return (
            <div key={h.id} className="bg-white rounded-xl shadow overflow-hidden">
              <Link to={`/houses/${h.id}`}>
                <img src={h.image} className="h-48 w-full object-cover" alt={h.title} />
              </Link>
              <div className="p-4">
                <h2 className="font-bold">{h.title}</h2>
                <p className="text-gray-500 text-sm">{h.location}, Homa Bay</p>
                <p className="mt-2 text-green-700 font-bold">KSh {h.rent} / month</p>
                <p className="text-sm">{h.type} • {h.rooms} room(s)</p>
                {h.phone && <p className="text-sm mt-1">📞 {h.phone}</p>}
                {h.phone ? (
                  <a href={waLink} target="_blank" rel="noreferrer" className="mt-3 block text-center w-full bg-green-600 text-white py-2 rounded font-bold">
                    💬 Chat on WhatsApp
                  </a>
                ) : (
                  <Link to={`/houses/${h.id}`} className="mt-3 block text-center w-full bg-green-700 text-white py-2 rounded">View Details</Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredHouses.length === 0 && <p className="text-center text-gray-500 mt-10 bg-yellow-50 p-4 rounded-lg">No houses found. Try another location or higher price.</p>}
    </div>
  );
}