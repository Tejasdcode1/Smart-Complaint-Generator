/**
 * User Auth Context — manages regular user JWT
 */

import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import axios from 'axios';

const UserAuthContext = createContext(null);
const API_BASE = 'http://localhost:3001/api';

export const UserAuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('user_token'));
  const [user, setUser] = useState(() => {
    try {
      const s = localStorage.getItem('user_info');
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const isLoggedIn = !!token;

  const saveSession = (token, user) => {
    setToken(token); setUser(user);
    localStorage.setItem('user_token', token);
    localStorage.setItem('user_info', JSON.stringify(user));
  };

  const clearSession = useCallback(() => {
    setToken(null); setUser(null);
    localStorage.removeItem('user_token');
    localStorage.removeItem('user_info');
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    setIsLoading(true); setError(null);
    try {
      const res = await axios.post(`${API_BASE}/users/register`, { name, email, password });
      const { user: u, token: t } = res.data.data;
      saveSession(t, u);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.error?.message || 'Registration failed.';
      setError(msg);
      return { success: false, error: msg };
    } finally { setIsLoading(false); }
  }, []);

  const login = useCallback(async ({ email, password }) => {
    setIsLoading(true); setError(null);
    try {
      const res = await axios.post(`${API_BASE}/users/login`, { email, password });
      const { user: u, token: t } = res.data.data;
      saveSession(t, u);
      return { success: true };
    } catch (err) {
      const msg = err.response?.data?.error?.message || 'Login failed.';
      setError(msg);
      return { success: false, error: msg };
    } finally { setIsLoading(false); }
  }, []);

  const logout = useCallback(() => {
    clearSession();
  }, [clearSession]);

  // Refresh user info on mount
  useEffect(() => {
    if (!token) return;
    axios.get(`${API_BASE}/users/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setUser(res.data.data.user))
      .catch(() => clearSession());
  }, [token, clearSession]);

  const getAuthHeader = useCallback(() => ({ Authorization: `Bearer ${token}` }), [token]);

  return (
    <UserAuthContext.Provider value={{
      token, user, isLoggedIn, isLoading, error,
      register, login, logout, getAuthHeader, setError
    }}>
      {children}
    </UserAuthContext.Provider>
  );
};

export default UserAuthContext;
