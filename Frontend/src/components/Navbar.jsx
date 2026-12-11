import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-xl font-bold text-green-700">
          🏠 CampusNest <span className="text-sm text-gray-500 font-normal hidden md:inline">Homa Bay</span>
        </Link>

        <div className="flex items-center gap-2 md:gap-4 text-sm font-medium">
          <Link to="/" className="hidden md:block hover:text-green-700">Home</Link>
          <Link to="/houses" className="hover:text-green-700">Houses</Link>

          {!user ? (
            <>
              <Link to="/login/student" className="bg-green-700 text-white px-3 py-2 rounded-lg">
                Login
              </Link>
              <Link to="/register/student" className="bg-yellow-400 text-black px-3 py-2 rounded-lg font-bold">
                Register
              </Link>
            </>
          ) : (
            <>
              <span className="hidden md:block text-gray-600">Hi, {user.name?.split(" ")[0]}</span>
              <button
                onClick={() => {
                  if (user.role === "landlord") navigate("/landlord/dashboard");
                  else if (user.role === "admin") navigate("/admin/dashboard");
                  else navigate("/student/dashboard");
                }}
                className="bg-green-100 text-green-700 px-3 py-2 rounded-lg font-bold"
              >
                Dashboard
              </button>
              <button onClick={logout} className="bg-red-600 text-white px-3 py-2 rounded-lg">
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile second row - Login options */}
      {!user && (
        <div className="md:hidden flex justify-center gap-2 pb-2 text-xs">
          <Link to="/login/landlord" className="bg-gray-100 px-3 py-1.5 rounded-full">Login as Landlord</Link>
          <Link to="/register/landlord" className="bg-gray-100 px-3 py-1.5 rounded-full">Register as Landlord</Link>
          <Link to="/admin/login" className="bg-gray-100 px-3 py-1.5 rounded-full">Admin</Link>
        </div>
      )}
    </nav>
  );
}