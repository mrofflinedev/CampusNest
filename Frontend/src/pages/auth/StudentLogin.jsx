
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function StudentLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [admission, setAdmission] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!admission || !password) {
      alert("Enter Admission Number and Password");
      return;
    }

    // Check if student registered before
    const savedStudents = JSON.parse(localStorage.getItem("students") || "[]");
    const found = savedStudents.find(
      (s) => s.admission.toLowerCase() === admission.toLowerCase()
    );

    const userData = {
      name: found?.name || `Student ${admission}`,
      admission: admission.toUpperCase(),
      role: "student",
    };

    login(userData);
    alert(`Karibu, ${userData.name}!`);
    navigate("/student/dashboard");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow mt-6">
      <h1 className="text-2xl font-bold text-center">Login as Student 🎓</h1>
      <p className="text-center text-gray-500 text-sm mt-1">
        Tom Mboya University • Homa Bay Town
      </p>

      <form onSubmit={handleLogin} className="space-y-3 mt-5">
        <div>
          <label className="block text-sm font-bold mb-1">Admission Number</label>
          <input
            type="text"
            placeholder="e.g. TMU/B/001/24"
            value={admission}
            onChange={(e) => setAdmission(e.target.value)}
            className="w-full border p-3 rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-bold mb-1">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border p-3 rounded-lg pr-12"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-sm text-gray-500"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-green-700 text-white py-3 rounded-lg font-bold hover:bg-green-800"
        >
          Login as Student
        </button>
      </form>

      <div className="text-center mt-5 text-sm space-y-2">
        <p>
          No account?{" "}
          <Link to="/register/student" className="text-green-700 font-bold">
            Register as Student
          </Link>
        </p>
        <div className="border-t pt-3 flex justify-center gap-4">
          <Link to="/login/landlord" className="text-blue-600 font-medium">
            Login as Landlord
          </Link>
          <span className="text-gray-300">|</span>
          <Link to="/admin/login" className="text-gray-600 font-medium">
            Admin
          </Link>
        </div>
      </div>

      <p className="text-center text-xs text-gray-400 mt-4">
        Demo: Use any Admission No + any password to login
      </p>
    </div>
  );
}