import { useState, useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function CommunityChat() {
  const { user } = useAuth();
  const [activeChannel, setActiveChannel] = useState("general");
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [onlineUsers, setOnlineUsers] = useState([]);
  const bottomRef = useRef(null);

  const channels = [
    { id: "general", name: "# general", desc: "All TMU students - anything", icon: "💬", color: "bg-green-600" },
    { id: "houses", name: "# houses-homa-bay", desc: "Vacant houses, rent, landlords", icon: "🏠", color: "bg-blue-600" },
    { id: "resources", name: "# resources", desc: "Notes, past papers, CATs", icon: "📚", color: "bg-purple-600" },
    { id: "marketplace", name: "# marketplace", desc: "Buy / Sell - beds, gas, books", icon: "🛒", color: "bg-orange-500" },
    { id: "lost-found", name: "# lost-found", desc: "Lost IDs, keys, phones", icon: "🔍", color: "bg-red-500" },
  ];

  // Seed data - blueprint demo
  const seedMessages = [
    { id: 1, channel: "general", from: "Mary Achieng", role: "student", course: "BCOM", text: "Karibu everyone! Anyone from Homa Bay town hostels?", time: "09:12", likes: 5 },
    { id: 2, channel: "general", from: "Kevin Otieno", role: "student", course: "BIT", text: "Mimi niko Sindo area, rent 3500, maji 24/7 🔥", time: "09:15", likes: 3 },
    { id: 3, channel: "houses", from: "Mama Njoroge", role: "landlord", course: "Landlord", text: "🏠 1 Bedroom vacant near TMU gate - KES 5000, WiFi + Water included. DM me!", time: "09:20", likes: 12 },
    { id: 4, channel: "houses", from: "Collins W.", role: "student", course: "BIT", text: "Natafuta bedsitter 3000-4000 around Shauri Yako, anyone?", time: "09:25", likes: 2 },
    { id: 5, channel: "resources", from: "Faith Atieno", role: "student", course: "Education", text: "📚 Nime-share Education Psychology notes kwa Resources tab, check!", time: "10:01", likes: 8 },
    { id: 6, channel: "marketplace", from: "Brian O.", role: "student", course: "BCOM", text: "Selling gas cylinder 6kg - 2500 only, Homa Bay town. Inbox!", time: "10:15", likes: 1 },
    { id: 7, channel: "general", from: "CampusNest Admin", role: "admin", course: "Admin", text: "⚠️ Reminder: Don't send money before viewing house! Always view first.", time: "10:30", likes: 15 },
  ];

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("campusnest_community_chat") || "null");
    if (saved) setMessages(saved);
    else { setMessages(seedMessages); localStorage.setItem("campusnest_community_chat", JSON.stringify(seedMessages)); }

    // Fake online students
    setOnlineUsers([
      { name: "Mary Achieng", course: "BCOM", online: true },
      { name: "Kevin Otieno", course: "BIT", online: true },
      { name: "Faith Atieno", course: "Education", online: true },
      { name: "Brian O.", course: "BCOM", online: true },
      { name: "Mama Njoroge", course: "Landlord", online: true },
      { name: "Collins W.", course: "BIT", online: false },
    ]);
  }, []);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, activeChannel]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;
    const msg = {
      id: Date.now(),
      channel: activeChannel,
      from: user?.name || "Guest Student",
      role: user?.role || "student",
      course: user?.admission || "TMU",
      text: newMsg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      likes: 0,
    };
    const updated = [...messages, msg];
    setMessages(updated);
    localStorage.setItem("campusnest_community_chat", JSON.stringify(updated));
    setNewMsg("");
  };

  const likeMessage = (id) => {
    const updated = messages.map(m => m.id === id ? { ...m, likes: (m.likes || 0) + 1 } : m);
    setMessages(updated);
    localStorage.setItem("campusnest_community_chat", JSON.stringify(updated));
  };

  const filtered = messages.filter(m => m.channel === activeChannel);
  const currentChannel = channels.find(c => c.id === activeChannel);

  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold">💬 Community Chat - All Students</h1>
          <p className="text-gray-500 text-sm">Tom Mboya University • Homa Bay Town • {onlineUsers.filter(u=>u.online).length} online now</p>
        </div>
        <Link to="/student/dashboard" className="bg-gray-100 px-4 py-2 rounded-full text-sm font-bold">← Dashboard</Link>
      </div>

      <div className="grid md:grid-cols-4 gap-4 mt-4">
        {/* LEFT - CHANNELS */}
        <div className="space-y-3">
          <div className="bg-white rounded-xl shadow p-3">
            <h3 className="font-bold text-sm mb-2">CHANNELS</h3>
            {channels.map(ch => (
              <button key={ch.id} onClick={()=>setActiveChannel(ch.id)} className={`w-full text-left p-3 rounded-xl mb-1 flex gap-2 ${activeChannel===ch.id ? "bg-green-50 border-2 border-green-600" : "bg-gray-50"}`}>
                <span className={`w-9 h-9 rounded-full text-white flex items-center justify-center shrink-0 ${ch.color}`}>{ch.icon}</span>
                <div className="min-w-0"><p className="font-bold text-sm truncate">{ch.name}</p><p className="text-xs text-gray-500 truncate">{ch.desc}</p><p className="text-xs text-green-600">{messages.filter(m=>m.channel===ch.id).length} messages</p></div>
              </button>
            ))}
          </div>

          <div className="bg-white rounded-xl shadow p-3">
            <h3 className="font-bold text-sm mb-2">🟢 ONLINE NOW ({onlineUsers.filter(u=>u.online).length})</h3>
            {onlineUsers.map((u,i)=>(
              <div key={i} className="flex items-center gap-2 py-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${u.online ? "bg-green-500" : "bg-gray-300"}`}></span>
                <span className="text-sm font-medium">{u.name}</span>
                <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full ml-auto">{u.course}</span>
              </div>
            ))}
            {user && <div className="flex items-center gap-2 py-1.5 border-t mt-2 pt-2"><span className="w-2.5 h-2.5 rounded-full bg-green-500"></span><span className="text-sm font-bold">{user.name} (You)</span></div>}
          </div>
        </div>

        {/* RIGHT - CHAT AREA */}
        <div className="md:col-span-3 bg-white rounded-xl shadow flex flex-col h-[600px] overflow-hidden">
          <div className="p-4 border-b flex justify-between items-center bg-gray-50">
            <div><p className="font-bold text-lg">{currentChannel?.name}</p><p className="text-xs text-gray-500">{currentChannel?.desc}</p></div>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">👥 {onlineUsers.filter(u=>u.online).length} online • All TMU students can see</span>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {filtered.length===0 && <p className="text-center text-gray-400 mt-10">No messages yet in this channel.<br/>Be the first to say Hi! 👋</p>}
            {filtered.map(m => {
              const isMe = m.from === user?.name;
              return (
                <div key={m.id} className={`flex gap-2 ${isMe ? "flex-row-reverse" : ""}`}>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white font-bold shrink-0 ${m.role==="landlord" ? "bg-orange-500" : m.role==="admin" ? "bg-red-500" : "bg-green-600"}`}>{m.from.charAt(0)}</div>
                  <div className={`max-w-[75%] p-3 rounded-2xl shadow-sm ${isMe ? "bg-green-600 text-white rounded-tr-none" : "bg-white rounded-tl-none"}`}>
                    <p className="text-xs font-bold flex gap-1 items-center">{m.from} <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${m.role==="landlord" ? "bg-orange-100 text-orange-700" : m.role==="admin" ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}>{m.role} • {m.course}</span><span className="opacity-60 font-normal ml-1">{m.time}</span></p>
                    <p className="text-sm mt-1">{m.text}</p>
                    <button onClick={()=>likeMessage(m.id)} className={`text-xs mt-1 ${isMe ? "text-green-100" : "text-gray-500"}`}>❤️ {m.likes || 0} Like</button>
                  </div>
                </div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={sendMessage} className="p-3 flex gap-2 border-t bg-white">
            <input value={newMsg} onChange={e=>setNewMsg(e.target.value)} placeholder={`Message ${currentChannel?.name} - visible to ALL students...`} className="flex-1 border p-3 rounded-full px-4" />
            <button className="bg-green-700 text-white px-6 rounded-full font-bold">Send ➤</button>
          </form>
          <p className="text-center text-[11px] text-gray-400 pb-2 bg-white">Be respectful. No scams. Report to Admin if someone asks for money.</p>
        </div>
      </div>
    </div>
  );
}