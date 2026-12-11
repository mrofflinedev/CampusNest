import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("houses");
  const [houses, setHouses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [resources, setResources] = useState([]);

  useEffect(() => {
    setHouses(JSON.parse(localStorage.getItem("houses") || "[]"));
    setResources(JSON.parse(localStorage.getItem("campusnest_resources") || "[]"));

    const allBookings = [];
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith("bookings_")) {
        const list = JSON.parse(localStorage.getItem(key) || "[]");
        list.forEach(b => allBookings.push({ ...b, studentKey: key }));
      }
    });
    setBookings(allBookings);

    const allUsers = [];
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith("user_") || key === "users" || key === "campusnest_users") {
        try {
          const val = JSON.parse(localStorage.getItem(key) || "[]");
          if (Array.isArray(val)) val.forEach(u => allUsers.push(u));
          else if (val.name) allUsers.push(val);
        } catch {}
      }
    });
    // Add demo users if none saved yet
    if (allUsers.length === 0) {
      allUsers.push(
        { name: "Collins Wawire", admission: "TMU/BIT/001", role: "student", email: "collins@tmu.ac.ke" },
        { name: "Mary Achieng", admission: "TMU/BCOM/012", role: "student", email: "mary@tmu.ac.ke" },
        { name: "Mama Njoroge", admission: "-", role: "landlord", email: "njoroge@gmail.com" },
        { name: "Mr. Otieno", admission: "-", role: "landlord", email: "otieno@gmail.com" }
      );
    }
    setUsers(allUsers);
  }, []);

  const updateHouseStatus = (id, status) => {
    const updated = houses.map(h => h.id === id ? { ...h, status } : h);
    setHouses(updated);
    localStorage.setItem("houses", JSON.stringify(updated));
  };

  const deleteHouse = (id) => {
    if (!confirm("Delete this house?")) return;
    const updated = houses.filter(h => h.id !== id);
    setHouses(updated);
    localStorage.setItem("houses", JSON.stringify(updated));
  };

  const deleteResource = (id) => {
    const updated = resources.filter(r => r.id !== id);
    setResources(updated);
    localStorage.setItem("campusnest_resources", JSON.stringify(updated));
  };

  const pending = houses.filter(h => h.status === "Pending Approval" || !h.status || h.status === "Pending").length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold">Admin Dashboard 🛡️</h1>
      <p className="text-gray-500 text-sm">Tom Mboya University • CampusNest Admin</p>

      {/* STATS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-2xl font-bold">{houses.length}</p><p className="text-sm text-gray-500">Total Houses</p></div>
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-2xl font-bold text-yellow-600">{pending}</p><p className="text-sm text-gray-500">Pending Approval</p></div>
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-2xl font-bold">{users.length}</p><p className="text-sm text-gray-500">Users</p></div>
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-2xl font-bold text-green-600">{bookings.length}</p><p className="text-sm text-gray-500">Bookings</p></div>
      </div>

      {/* TABS */}
      <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
        <button onClick={()=>setTab("houses")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="houses" ? "bg-black text-white" : "bg-gray-100"}`}>🏠 Houses ({houses.length})</button>
        <button onClick={()=>setTab("bookings")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="bookings" ? "bg-black text-white" : "bg-gray-100"}`}>📋 Bookings ({bookings.length})</button>
        <button onClick={()=>setTab("users")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="users" ? "bg-black text-white" : "bg-gray-100"}`}>👥 Users ({users.length})</button>
        <button onClick={()=>setTab("resources")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="resources" ? "bg-black text-white" : "bg-gray-100"}`}>📚 Resources ({resources.length})</button>
        <button onClick={()=>navigate("/community-chat")} className="px-4 py-2 rounded-full font-bold bg-blue-600 text-white whitespace-nowrap">💬 Community Chat →</button>
        <button onClick={()=>navigate("/houses")} className="px-4 py-2 rounded-full font-bold bg-yellow-400 whitespace-nowrap">🔍 View Site</button>
      </div>

      {/* HOUSES */}
      {tab==="houses" && (
        <div className="mt-4 space-y-3">
          {houses.length===0 && <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">No houses yet. Landlords will add houses here.</div>}
          {houses.map(h=>(
            <div key={h.id} className="bg-white p-4 rounded-xl shadow flex flex-col md:flex-row gap-4">
              <img src={h.image} className="w-full md:w-32 h-24 object-cover rounded-lg" alt="" />
              <div className="flex-1"><p className="font-bold">{h.title}</p><p className="text-sm text-gray-500">{h.location} • KES {h.price}/month • By {h.owner || h.landlord}</p><span className={`text-xs px-2 py-1 rounded-full font-bold ${h.status==="Approved" ? "bg-green-100 text-green-700" : h.status==="Rejected" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>{h.status || "Pending"}</span></div>
              <div className="flex gap-2 items-start"><button onClick={()=>updateHouseStatus(h.id,"Approved")} className="bg-green-600 text-white px-3 py-2 rounded-lg text-sm font-bold">Approve ✓</button><button onClick={()=>updateHouseStatus(h.id,"Rejected")} className="bg-orange-500 text-white px-3 py-2 rounded-lg text-sm font-bold">Reject</button><button onClick={()=>deleteHouse(h.id)} className="bg-red-100 text-red-600 px-3 py-2 rounded-lg text-sm font-bold">Delete</button></div>
            </div>
          ))}
        </div>
      )}

      {/* BOOKINGS */}
      {tab==="bookings" && (
        <div className="mt-4 space-y-3">
          {bookings.length===0 && <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">No bookings yet.</div>}
          {bookings.map(b=>(
            <div key={b.id} className="bg-white p-4 rounded-xl shadow flex justify-between"><div><p className="font-bold">{b.title} • {b.studentName || "Student"}</p><p className="text-sm text-gray-500">{b.location} • KES {b.price}/month • {b.studentKey}</p></div><span className="bg-yellow-100 px-3 py-1 rounded-full text-sm h-fit font-bold">{b.status || "Pending"}</span></div>
          ))}
        </div>
      )}

      {/* USERS */}
      {tab==="users" && (
        <div className="mt-4 bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm"><thead className="bg-gray-100"><tr><th className="text-left p-3">Name</th><th className="text-left p-3">Admission</th><th className="text-left p-3">Role</th><th className="text-left p-3">Email</th></tr></thead><tbody>{users.map((u,i)=>(<tr key={i} className="border-t"><td className="p-3 font-bold">{u.name}</td><td className="p-3">{u.admission || "-"}</td><td className="p-3"><span className={`px-2 py-1 rounded-full text-xs font-bold ${u.role==="landlord" ? "bg-blue-100 text-blue-700" : u.role==="admin" ? "bg-black text-white" : "bg-green-100 text-green-700"}`}>{u.role || "student"}</span></td><td className="p-3">{u.email || "-"}</td></tr>))}</tbody></table>
        </div>
      )}

      {/* RESOURCES */}
      {tab==="resources" && (
        <div className="mt-4 space-y-3">
          {resources.length===0 && <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">No resources shared yet.</div>}
          {resources.map(r=>(
            <div key={r.id} className="bg-white p-4 rounded-xl shadow flex justify-between items-center"><div><p className="font-bold">{r.title}</p><p className="text-sm text-gray-500">{r.course} • By {r.sharedBy}</p><p className="text-xs text-blue-600">{r.link}</p></div><button onClick={()=>deleteResource(r.id)} className="bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-bold">Delete</button></div>
          ))}
        </div>
      )}
    </div>
  );
}