import { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

function fixRole(user) {
  if (!user) return user;
  const name = `${user.username || ''} ${user.first_name || ''} ${user.email || ''}`.toLowerCase();
  if (name.includes('admin') || user.is_superuser || user.is_staff) {
    return { ...user, role: 'admin' };
  }
  return user;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('campusnest_user');
    return saved ? fixRole(JSON.parse(saved)) : null;
  });

  useEffect(() => {
    if (user) localStorage.setItem('campusnest_user', JSON.stringify(user));
    else localStorage.removeItem('campusnest_user');
  }, [user]);

  const login = async (username, password, role) => {
    const res = await api.post('/auth/login/', { username, password, role });
    if (res.data.error) throw new Error(res.data.error);
    const fixed = fixRole(res.data);
    setUser(fixed);
    return fixed;
  };

  const register = async (data) => {
    const res = await api.post('/auth/register/', data);
    if (res.data.username) setUser(fixRole(res.data));
    return res.data;
  };

  const updateProfilePic = async (file) => {
    const formData = new FormData();
    formData.append('profile_pic', file);
    const res = await api.patch(`/users/${user.id}/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    const updated = fixRole({ ...user, ...res.data });
    setUser(updated);
    return updated;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, setUser, login, register, logout, updateProfilePic, isLoggedIn: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);