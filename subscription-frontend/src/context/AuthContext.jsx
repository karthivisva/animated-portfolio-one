import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import apiClient from '../utils/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('user');
    try { return raw ? JSON.parse(raw) : null; } catch { return null; }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
  }, [token]);

  useEffect(() => {
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [user]);

  const login = useCallback(async (email, password) => {
    setIsLoading(true); setError(null);
    try {
      const { data } = await apiClient.post('/api/auth/login', { email, password });
      setToken(data?.token);
      setUser(data?.user || null);
      return { success: true };
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed');
      return { success: false, message: err?.response?.data?.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const register = useCallback(async (name, email, password, role) => {
    setIsLoading(true); setError(null);
    try {
      const { data } = await apiClient.post('/api/auth/register', { name, email, password, role });
      setToken(data?.token);
      setUser(data?.user || null);
      return { success: true };
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed');
      return { success: false, message: err?.response?.data?.message };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(() => ({
    token,
    user,
    role: user?.role || 'user',
    isAuthenticated: Boolean(token),
    isLoading,
    error,
    login,
    register,
    logout,
  }), [token, user, isLoading, error, login, register, logout]);

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

