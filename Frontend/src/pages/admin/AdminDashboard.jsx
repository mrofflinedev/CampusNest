import { useState } from "react";

export default function AdminDashboard() {
  const [pendingLandlords] = useState([
    { id: 1, name: "John Kamau", phone: "0722123456", idNumber: "12345678", location: "Sofia" },
    { id: 2, name: "Mary Atieno", phone: "0711223344", idNumber: "87654321", location: "Shauri Yako" },
  ]);

  const [pendingHouses] = useState([
    { id: 1, title: "Bedsitter near Tom Mboya Gate", landlord: "John Kamau", rent: 5000 },
    { id: 2, title: "1 Bedroom - Sofia Estate", landlord: "Mary Atieno", rent: 8000 },
  ]);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-3xl font-bold">{pendingLandlords.length}</p>
          <p className="text-gray-500">Pending Landlords</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-3xl font-bold">{pendingHouses.length}</p>
          <p className="text-gray-500">Pending Houses</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow text-center">
          <p className="text-3xl font-bold">0</p>
          <p className="text-gray-500">Reported Houses</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold text-lg mb-3">Pending Landlords - Approve / Reject</h2>
        {pendingLandlords.map((l) => (
          <div key={l.id} className="flex justify-between items-center border-b py-3">
            <div>
              <p className="font-bold">{l.name}</p>
              <p className="text-sm text-gray-500">{l.phone} • ID: {l.idNumber} • {l.location}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => alert(`Approved ${l.name}`)} className="bg-green-600 text-white px-3 py-1 rounded">Approve</button>
              <button onClick={() => alert(`Rejected ${l.name}`)} className="bg-red-600 text-white px-3 py-1 rounded">Reject</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-bold text-lg mb-3">Pending Houses - Approve / Reject</h2>
        {pendingHouses.map((h) => (
          <div key={h.id} className="flex justify-between items-center border-b py-3">
            <div>
              <p className="font-bold">{h.title}</p>
              <p className="text-sm text-gray-500">By {h.landlord} • Ksh {h.rent}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => alert(`Approved ${h.title}`)} className="bg-green-600 text-white px-3 py-1 rounded">Approve</button>
              <button onClick={() => alert(`Rejected ${h.title}`)} className="bg-red-600 text-white px-3 py-1 rounded">Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}