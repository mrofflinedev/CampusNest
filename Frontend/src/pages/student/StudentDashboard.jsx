import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState("houses");

  const [houses, setHouses] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [chatTarget, setChatTarget] = useState("Landlord - Mama Njoroge");
  const [resources, setResources] = useState([]);
  const [resTitle, setResTitle] = useState("");
  const [resCourse, setResCourse] = useState("");
  const [resLink, setResLink] = useState("");

  useEffect(() => {
    setHouses(JSON.parse(localStorage.getItem("houses") || "[]"));
    setBookings(JSON.parse(localStorage.getItem(`bookings_${user?.admission}`) || "[]"));
    setMessages(JSON.parse(localStorage.getItem("campusnest_chat") || "[]"));
    setResources(JSON.parse(localStorage.getItem("campusnest_resources") || "[]"));
  }, [user]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    const msg = { id: Date.now(), from: user?.name || "Student", to: chatTarget, text: newMsg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    const updated = [...messages, msg];
    setMessages(updated);
    localStorage.setItem("campusnest_chat", JSON.stringify(updated));
    setNewMsg("");
    setTimeout(() => {
      const reply = { id: Date.now()+1, from: chatTarget, to: user?.name, text: "Sawa, nimepokea. Nitakujibu hivi karibuni!", time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      const withReply = [...JSON.parse(localStorage.getItem("campusnest_chat") || "[]"), reply];
      setMessages(withReply);
      localStorage.setItem("campusnest_chat", JSON.stringify(withReply));
    }, 1000);
  };

  const shareResource = (e) => {
    e.preventDefault();
    if (!resTitle || !resCourse) { alert("Fill title and course"); return; }
    const newRes = { id: Date.now(), title: resTitle, course: resCourse, link: resLink || "No link - ask me in chat", sharedBy: user?.name || "Student", downloads: 0, date: new Date().toLocaleDateString() };
    const updated = [newRes, ...resources];
    setResources(updated);
    localStorage.setItem("campusnest_resources", JSON.stringify(updated));
    setResTitle(""); setResCourse(""); setResLink("");
    alert("Resource shared!");
  };

  const landlords = ["Landlord - Mama Njoroge", "Landlord - Mr. Otieno", "Landlord - Homa Bay Hostels", "CampusNest Support"];

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <h1 className="text-2xl font-bold">Karibu, {user?.name} 🎓</h1>
      <p className="text-gray-500 text-sm">{user?.admission} • Tom Mboya University • Homa Bay</p>

      {/* ===== COMMUNITY CHAT BANNER - ALWAYS VISIBLE ===== */}
      <div onClick={()=>navigate("/community-chat")} className="mt-4 bg-blue-600 text-white p-4 rounded-xl flex justify-between items-center cursor-pointer shadow">
        <div>
          <p className="font-bold text-lg">💬 Community Chat - All Students</p>
          <p className="text-sm text-blue-100">Chat with ALL TMU students • #general • #houses • #resources • #marketplace • 5 online now</p>
        </div>
        <span className="bg-white text-blue-600 px-4 py-2 rounded-full font-bold whitespace-nowrap ml-2">Open Chat →</span>
      </div>

      {/* ===== TABS ===== */}
      <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
        <button onClick={()=>setTab("houses")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="houses" ? "bg-green-700 text-white" : "bg-gray-100"}`}>🏠 My Houses</button>
        <button onClick={()=>setTab("chat")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="chat" ? "bg-green-700 text-white" : "bg-gray-100"}`}>💬 My Chat</button>
        <button onClick={()=>setTab("resources")} className={`px-4 py-2 rounded-full font-bold whitespace-nowrap ${tab==="resources" ? "bg-green-700 text-white" : "bg-gray-100"}`}>📚 Resources</button>
        <button onClick={()=>navigate("/community-chat")} className="px-4 py-2 rounded-full font-bold bg-blue-600 text-white whitespace-nowrap shadow">💬 Community Chat →</button>
        <button onClick={()=>navigate("/houses")} className="px-4 py-2 rounded-full font-bold bg-yellow-400 whitespace-nowrap">🔍 Find Houses</button>
      </div>

      {/* ===== HOUSES TAB ===== */}
      {tab === "houses" && (
        <div className="mt-4">
          <h2 className="font-bold text-lg">My Bookings</h2>
          {bookings.length === 0 ? (
            <div className="bg-white p-6 rounded-xl shadow mt-3 text-center">
              <p className="text-gray-500">You haven't booked any house yet.</p>
              <button onClick={()=>navigate("/houses")} className="mt-3 bg-green-700 text-white px-5 py-2 rounded-lg">Browse Houses in Homa Bay</button>
            </div>
          ) : bookings.map(b => (
            <div key={b.id} className="bg-white p-4 rounded-xl shadow mt-3 flex justify-between">
              <div><p className="font-bold">{b.title}</p><p className="text-sm text-gray-500">{b.location} • KES {b.price}/month</p></div>
              <span className="bg-yellow-100 px-3 py-1 rounded-full text-sm h-fit">{b.status || "Pending"}</span>
            </div>
          ))}
          <h2 className="font-bold text-lg mt-6">Available Houses Near TMU</h2>
          <div className="grid md:grid-cols-3 gap-4 mt-3">
            {houses.slice(0,6).map(h => (
              <div key={h.id} className="bg-white rounded-xl shadow overflow-hidden">
                <img src={h.image} alt="" className="w-full h-40 object-cover" />
                <div className="p-3"><p className="font-bold">{h.title}</p><p className="text-sm text-gray-500">{h.location}</p><p className="text-green-700 font-bold">KES {h.price}/month</p></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===== MY CHAT TAB (1-to-1 with landlord) ===== */}
      {tab === "chat" && (
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow p-3">
            <h3 className="font-bold mb-2">Chat With Landlord</h3>
            {landlords.map(l => (
              <button key={l} onClick={()=>setChatTarget(l)} className={`w-full text-left p-3 rounded-lg mb-1 ${chatTarget===l ? "bg-green-100 border border-green-500" : "bg-gray-50"}`}>
                <p className="font-bold text-sm">👤 {l}</p><p className="text-xs text-green-600">● Online</p>
              </button>
            ))}
            <button onClick={()=>navigate("/community-chat")} className="w-full mt-3 bg-blue-600 text-white p-3 rounded-lg font-bold text-sm">💬 Go to Community Chat (All Students) →</button>
          </div>
          <div className="md:col-span-2 bg-white rounded-xl shadow flex flex-col h-[500px]">
            <div className="p-3 border-b font-bold bg-green-700 text-white rounded-t-xl">💬 Chatting with {chatTarget}</div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-gray-50">
              {messages.filter(m => m.to===chatTarget || m.from===chatTarget).length === 0 ? <p className="text-center text-gray-400 mt-10">No messages yet. Say Hi! 👋</p> : messages.filter(m => m.to===chatTarget || m.from===chatTarget).map(m => (
                <div key={m.id} className={`max-w-[80%] p-2 rounded-xl text-sm ${m.from===user?.name ? "bg-green-600 text-white ml-auto" : "bg-white shadow"}`}>
                  <p className="text-[11px] opacity-70 font-bold">{m.from} • {m.time}</p><p>{m.text}</p>
                </div>
              ))}
            </div>
            <form onSubmit={sendMessage} className="p-2 flex gap-2 border-t">
              <input value={newMsg} onChange={e=>setNewMsg(e.target.value)} placeholder="Type message..." className="flex-1 border p-2 rounded-full px-4" />
              <button className="bg-green-700 text-white px-5 rounded-full font-bold">Send ➤</button>
            </form>
          </div>
        </div>
      )}

      {/* ===== RESOURCES TAB ===== */}
      {tab === "resources" && (
        <div className="mt-4 grid md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl shadow p-4 h-fit">
            <h3 className="font-bold">📤 Share Resource</h3>
            <form onSubmit={shareResource} className="space-y-2 mt-3">
              <input value={resTitle} onChange={e=>setResTitle(e.target.value)} placeholder="Title e.g. BIT 101 Notes" className="w-full border p-2 rounded-lg" />
              <input value={resCourse} onChange={e=>setResCourse(e.target.value)} placeholder="Course e.g. BIT, BCOM" className="w-full border p-2 rounded-lg" />
              <input value={resLink} onChange={e=>setResLink(e.target.value)} placeholder="Google Drive link (optional)" className="w-full border p-2 rounded-lg" />
              <button className="w-full bg-green-700 text-white py-2 rounded-lg font-bold">Share Resource</button>
            </form>
          </div>
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-bold">📚 Shared Resources ({resources.length})</h3>
            {resources.length === 0 && <div className="bg-white p-6 rounded-xl shadow text-center text-gray-500">No resources yet. Be the first to share!</div>}
            {resources.map(r => (
              <div key={r.id} className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
                <div><p className="font-bold">{r.title}</p><p className="text-sm text-gray-500">{r.course} • Shared by {r.sharedBy} • {r.date}</p><p className="text-xs text-blue-600">{r.link}</p></div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold">Download</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}