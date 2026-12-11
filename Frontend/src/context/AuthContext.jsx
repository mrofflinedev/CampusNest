import { createContext, useContext, useState } from "react";
const AuthContext = createContext();
export function AuthProvider({ children }) {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user") || "null"));
  // user shape: { name, role: 'student'|'landlord'|'admin', status: 'pending'|'approved', admissionNumber, phone, ... }
  const login = (userData, tokens) => {
    setUser(userData); localStorage.setItem("user", JSON.stringify(userData));
    if (tokens) localStorage.setItem("access", tokens.access);
  };
  const logout = () => { setUser(null); localStorage.clear(); };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);