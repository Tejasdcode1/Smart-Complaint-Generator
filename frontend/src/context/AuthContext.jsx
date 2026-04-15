/**
 * Admin Auth Context — manages admin JWT only
 */

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import axios from 'axios';

const AdminAuthContext = createContext(null);
const API_BASE = 'http://localhost:3001/api';

export const AdminAuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('admin_token'));
  const [admin, setAdmin] = useState(() => {
    try {
      const s = localStorage.getItem('admin_info');
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const isAuthenticated = !!token;

  const login = useCallback(async (username, password) => {
    setIsLoading(true); setError(null);
    try {
      const res = await axios.post(`${API_BASE}/auth/login`, { username, password });
      const { token: t, username: u, role } = res.data.data;
      setToken(t); setAdmin({ username: u, role });
      localStorage.setItem('admin_token', t);
      localStorage.setItem('admin_info', JSON.stringify({ username: u, role }));
      return true;
    } catch (err) {
      setError(err.response?.data?.error?.message || 'Login failed.');
      return false;
    } finally { setIsLoading(false); }
  }, []);

  const logout = useCallback(() => {
    setToken(null); setAdmin(null);
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_info');
  }, []);

  useEffect(() => {
    if (!token) return;
    axios.get(`${API_BASE}/auth/verify`, { headers: { Authorization: `Bearer ${token}` } })
      .catch(() => {
        logout();
      });
  }, [token, logout]);

  const getAuthHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  return (
    <AdminAuthContext.Provider value={{ token, admin, isAuthenticated, isLoading, error, login, logout, getAuthHeader, setError }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const AuthProvider = AdminAuthProvider;
export default AdminAuthContext;
