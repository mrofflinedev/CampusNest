import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function HouseDetails() {
  const { id } = useParams();
  const [house, setHouse] = useState(null);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("allHouses") || "[]");
    const defaults = [
      { id: 1, title: "Bedsitter - Makongeni", rent: 5000, location: "Makongeni", type: "Bedsitter", description: "Water 24/7, WiFi available, Security, Near gate.", image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800" },
      { id: 2, title: "Single Room - Sofia Estate", rent: 3500, location: "Sofia", type: "Single Room", description: "Quiet, water available, near main road.", image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800" },
      { id: 3, title: "1 Bedroom - Macedonia", rent: 8000, location: "Macedonia", type: "1 Bedroom", description: "Spacious, parking, WiFi, security.", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800" },
      { id: 4, title: "Bedsitter - Shauri Yako", rent: 4500, location: "Shauri Yako", type: "Bedsitter", description: "New building, water & tokens.", image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800" },
    ];
    const found = [...defaults, ...all].find(h => String(h.id) === String(id));
    setHouse(found);
  }, [id]);

  if (!house) return <p className="text-center py-10">House not found. <Link to="/houses" className="text-green-700 font-bold">Back to Houses</Link></p>;

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-xl shadow overflow-hidden">
      <img src={house.image} className="w-full h-72 object-cover" alt="" />
      <div className="p-6">
        <h1 className="text-2xl font-bold">{house.title}</h1>
        <p className="text-gray-500">{house.location} • {house.type}</p>
        <p className="text-2xl font-bold text-green-700 mt-2">Ksh {house.rent} / month</p>
        <p className="mt-4 text-gray-700">{house.description || "No description provided."}</p>
        <div className="flex gap-3 mt-6">
          <button onClick={() => alert("Booking request sent! Landlord will contact you.")} className="bg-green-700 text-white px-5 py-3 rounded-lg font-bold flex-1">Book This House</button>
          <Link to="/houses" className="bg-gray-200 px-5 py-3 rounded-lg font-bold">Back</Link>
        </div>
      </div>
    </div>
  );
}