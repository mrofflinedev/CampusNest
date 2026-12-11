import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto px-4 py-8 grid md:grid-cols-3 gap-6">

        {/* Brand */}
        <div>
          <h2 className="text-xl font-bold">🏠 CampusNest</h2>
          <p className="text-gray-400 text-sm mt-2">
            Find houses near Tom Mboya University, Homa Bay.
            Chat with landlords, share resources, and connect with all TMU students.
          </p>
          <p className="text-sm mt-3">📍 Homa Bay, Kenya • 🎓 Tom Mboya University</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold mb-3">Quick Links</h3>
          <div className="flex flex-col gap-1 text-gray-300 text-sm">
            <Link to="/" className="hover:text-yellow-400">Home</Link>
            <Link to="/houses" className="hover:text-yellow-400">Browse Houses</Link>
            <Link to="/community-chat" className="hover:text-yellow-400">Community Chat</Link>
            <Link to="/login/student" className="hover:text-yellow-400">Student Login</Link>
            <Link to="/login/landlord" className="hover:text-yellow-400">Landlord Login</Link>
          </div>
        </div>

        {/* Developer Credit */}
        <div className="bg-gray-800 rounded-xl p-4">
          <h3 className="font-bold mb-2">👨‍💻 Developed By</h3>
          <p className="text-lg font-bold text-yellow-400">Collins Wawire</p>
          <p className="text-sm text-gray-300">@mrofflinedev • Mr Offline Dev</p>
          <p className="text-sm text-gray-400 mt-2">
            Student • Developer • Founder of CampusNest
          </p>
          <div className="flex gap-2 mt-3">
            <a href="https://github.com/mr-offline01" target="_blank" rel="noreferrer" className="bg-white text-black px-3 py-1.5 rounded-full text-xs font-bold">GitHub</a>
            <a href="https://instagram.com/mr_offline_dev" target="_blank" rel="noreferrer" className="bg-pink-600 px-3 py-1.5 rounded-full text-xs font-bold">Instagram</a>
            <a href="https://www.threads.com/@mroffline01" target="_blank" rel="noreferrer" className="bg-gray-700 px-3 py-1.5 rounded-full text-xs font-bold">Threads</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-sm text-gray-400">
          <p>© {new Date().getFullYear()} CampusNest. All rights reserved.</p>
          <p>
            Crafted with ❤️ by <span className="text-yellow-400 font-bold">Collins Wawire (@mrofflinedev)</span> • Homa Bay, Kenya
          </p>
        </div>
      </div>
    </footer>
  );
}