import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function LandlordDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("houses");

  const [myHouses, setMyHouses] = useState([]);
  const [allHouses, setAllHouses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [chatTarget, setChatTarget] = useState("Student - Collins W.");
  const [newMsg, setNewMsg] = useState("");

  // Add House Form
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("Homa Bay Town");
  const [price, setPrice] = useState("");
  const [bedrooms, setBedrooms] = useState("1 Bedroom");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800");

  useEffect(() => {
    const houses = JSON.parse(localStorage.getItem("houses") || "[]");
    setAllHouses(houses);
    setMyHouses(houses.filter(h => h.owner === user?.name || h.landlord === user?.name));

    // All bookings from all students
    const allBookings = [];
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith("bookings_")) {
        const list = JSON.parse(localStorage.getItem(key) || "[]");
        list.forEach(b => allBookings.push({ ...b, studentKey: key }));
      }
    });
    setBookings(allBookings);
    setMessages(JSON.parse(localStorage.getItem("campusnest_chat") || "[]"));
  }, [user]);

  const addHouse = (e) => {
    e.preventDefault();
    if (!title || !price) { alert("Fill title and price"); return; }
    const newHouse = {
      id: Date.now(),
      title, location, price: Number(price), bedrooms, desc,
      image, owner: user?.name || "Landlord",
      landlord: user?.name || "Landlord",
      status: "Pending Approval",
      date: new Date().toLocaleDateString()
    };
    const updated = [newHouse, ...allHouses];
    localStorage.setItem("houses", JSON.stringify(updated));
    setAllHouses(updated);
    setMyHouses(updated.filter(h => h.owner === user?.name));
    setTitle(""); setPrice(""); setDesc("");
    alert("House added! Waiting for Admin approval.");
    setTab("houses");
  };

  const deleteHouse = (id) => {
    if (!confirm("Delete this house?")) return;
    const updated = allHouses.filter(h => h.id !== id);
    localStorage.setItem("houses", JSON.stringify(updated));
    setAllHouses(updated);
    setMyHouses(updated.filter(h => h.owner === user?.name));
  };

  const updateBooking = (bookingId, newStatus) => {
    const key = bookings.find(b => b.id === bookingId)?.studentKey;
    if (!key) return;
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    const updatedList = list.map(b => b.id === bookingId ? { ...b, status: newStatus } : b);
    localStorage.setItem(key, JSON.stringify(updatedList));
    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: newStatus } : b));
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    const msg = { id: Date.now(), from: user?.name || "Landlord", to: chatTarget, text: newMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    const updated = [...messages, msg];
    setMessages(updated);
    localStorage.setItem("campusnest_chat", JSON.stringify(updated));
    setNewMsg("");
  };

  const students = ["Student - Collins W.", "Student - Mary Achieng", "Student - Kevin Otieno", "Student - Faith Atieno"];

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold">Karibu Landlord, {user?.name} 🏠</h1>
      <p className="text-gray-500 text-sm">Homa Bay • {myHouses.length} houses • {bookings.length} bookings</p>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-3 mt-4">
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-2xl font-bold">{myHouses.length}</p><p className="text-sm text-gray-500">My Houses</p></div>
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-2xl font-bold text-yellow-600">{bookings.filter(b=>b.status==="Pending").length}</p><p className="text-sm text-gray-500">Pending Bookings</p></div>
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-2xl font-bold text-green-600">{bookings.filter(b=>b.status==="Approved").length}</p><p className="text-sm text-gray-500">Approved</p></div>
      </div>

      {/* TABS */}
      <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
        <button onClick={()=>setTab("houses")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="houses" ? "bg-green-700 text-white" : "bg-gray-100"}`}>🏠 My Houses</button>
        <button onClick={()=>setTab("add")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="add" ? "bg-green-700 text-white" : "bg-gray-100"}`}>➕ Add House</button>
        <button onClick={()=>setTab("bookings")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="bookings" ? "bg-green-700 text-white" : "bg-gray-100"}`}>📋 Bookings ({bookings.length})</button>
        <button onClick={()=>setTab("chat")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="chat" ? "bg-green-700 text-white" : "bg-gray-100"}`}>💬 Chat Students</button>
        <button onClick={()=>navigate("/community-chat")} className="px-4 py-2 rounded-full font-bold bg-blue-600 text-white whitespace-nowrap">💬 Community Chat →</button>
      </div>

      {/* MY HOUSES */}
      {tab==="houses" && (
        <div className="mt-4">
          {myHouses.length===0 ? <div className="bg-white p-6 rounded-xl shadow text-center"><p className="text-gray-500">No houses yet.</p><button onClick={()=>setTab("add")} className="mt-3 bg-green-700 text-white px-5 py-2 rounded-lg">Add Your First House</button></div> :
          <div className="grid md:grid-cols-3 gap-4">{myHouses.map(h=>(
            <div key={h.id} className="bg-white rounded-xl shadow overflow-hidden">
              <img src={h.image} className="w-full h-40 object-cover" alt="" />
              <div className="p-3"><p className="font-bold">{h.title}</p><p className="text-sm text-gray-500">{h.location} • {h.bedrooms}</p><p className="text-green-700 font-bold">KES {h.price}/month</p><p className="text-xs bg-yellow-100 inline-block px-2 py-0.5 rounded-full mt-1">{h.status}</p><p className="text-sm text-gray-500 mt-1">{h.desc}</p><button onClick={()=>deleteHouse(h.id)} className="mt-2 w-full bg-red-100 text-red-600 py-1.5 rounded-lg text-sm font-bold">Delete</button></div>
            </div>))}</div>}
        </div>
      )}

      {/* ADD HOUSE */}
      {tab==="add" && (
        <form onSubmit={addHouse} className="bg-white p-5 rounded-xl shadow mt-4 space-y-3 max-w-xl">
          <h2 className="font-bold text-lg">➕ Add New House in Homa Bay</h2>
          <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title e.g. 1 Bedroom near TMU Gate" className="w-full border p-2.5 rounded-lg" />
          <select value={location} onChange={e=>setLocation(e.target.value)} className="w-full border p-2.5 rounded-lg"><option>Homa Bay Town</option><option>Shauri Yako</option><option>Sindo</option><option>Near TMU Gate</option><option>Kendu Bay</option></select>
          <div className="grid grid-cols-2 gap-3"><input value={price} onChange={e=>setPrice(e.target.value)} type="number" placeholder="Price KES / month e.g. 5000" className="border p-2.5 rounded-lg" /><select value={bedrooms} onChange={e=>setBedrooms(e.target.value)} className="border p-2.5 rounded-lg"><option>Bedsitter</option><option>1 Bedroom</option><option>2 Bedroom</option><option>Single Room</option></select></div>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} placeholder="Description: Water, WiFi, Security, distance to TMU..." className="w-full border p-2.5 rounded-lg" rows="3" />
          <input value={image} onChange={e=>setImage(e.target.value)} placeholder="Image URL" className="w-full border p-2.5 rounded-lg" />
          <button className="w-full bg-green-700 text-white py-3 rounded-lg font-bold">Add House →</button>
        </form>
      )}

      {/* BOOKINGS */}
      {tab==="bookings" && (
        <div className="mt-4 space-y-3">
          {bookings.length===0 ? <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">No bookings yet. Students will appear here when they book your house.</div> :
          bookings.map(b=>(
            <div key={b.id} className="bg-white p-4 rounded-xl shadow flex flex-col md:flex-row justify-between gap-3">
              <div><p className="font-bold">{b.title} • {b.studentName || "Student"}</p><p className="text-sm text-gray-500">{b.location} • KES {b.price}/month • {b.date || ""}</p><p className="text-sm">Student: {b.studentAdmission || b.studentKey} • Phone: {b.studentPhone || "Check chat"}</p><span className={`text-xs px-2 py-1 rounded-full font-bold ${b.status==="Approved" ? "bg-green-100 text-green-700" : b.status==="Rejected" ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"}`}>{b.status || "Pending"}</span></div>
              <div className="flex gap-2 items-start"><button onClick={()=>updateBooking(b.id,"Approved")} className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-bold">Approve ✓</button><button onClick={()=>updateBooking(b.id,"Rejected")} className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-bold">Reject ✕</button></div>
            </div>
          ))}
        </div>
      )}

      {/* CHAT */}
      {tab==="chat" && (
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow p-3">{students.map(s=>(<button key={s} onClick={()=>setChatTarget(s)} className={`w-full text-left p-3 rounded-lg mb-1 ${chatTarget===s ? "bg-green-100 border border-green-500" : "bg-gray-50"}`}><p className="font-bold text-sm">👤 {s}</p><p className="text-xs text-green-600">● Online</p></button>))}</div>
          <div className="md:col-span-2 bg-white rounded-xl shadow flex flex-col h-[500px]">
            <div className="p-3 border-b font-bold bg-green-700 text-white rounded-t-xl">💬 Chatting with {chatTarget}</div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50">{messages.filter(m=>m.to===chatTarget || m.from===chatTarget).length===0 ? <p className="text-center text-gray-400 mt-10">No messages yet.</p> : messages.filter(m=>m.to===chatTarget || m.from===chatTarget).map(m=>(<div key={m.id} className={`max-w-[80%] p-2 rounded-xl text-sm ${m.from===user?.name ? "bg-green-600 text-white ml-auto" : "bg-white shadow"}`}><p className="text-[11px] opacity-70 font-bold">{m.from} • {m.time}</p><p>{m.text}</p></div>))}</div>
            <form onSubmit={sendMessage} className="p-2 flex gap-2 border-t"><input value={newMsg} onChange={e=>setNewMsg(e.target.value)} placeholder="Type message..." className="flex-1 border p-2 rounded-full px-4" /><button className="bg-green-700 text-white px-5 rounded-full font-bold">Send ➤</button></form>
          </div>
        </div>
      )}
    </div>
  );
}