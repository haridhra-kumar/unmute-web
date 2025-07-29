import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Persist user/token on change
  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
  }, [token, user]);

  // Rehydrate user from localStorage on mount if user is null
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser && !user) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Check token validity on mount
  useEffect(() => {
    if (token) verifyToken();
    // eslint-disable-next-line
  }, []);

  const login = async (email, password, isAdmin = false) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/auth/login', { 
        email, 
        password,
        admin: isAdmin 
      });
      
      if (!res.data.success) {
        throw new Error(res.data.message || 'Login failed');
      }
      
      // Set token and user data
      setToken(res.data.token);
      setUser({
        _id: res.data.user?._id,
        name: res.data.user?.name || email.split('@')[0],
        email: email,
        role: res.data.user?.role || 'user'
      });
      
      return true;
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const register = async (name, email, password, role) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post('/auth/register', { name, email, password, role });
      if (!res.data.success) throw new Error(res.data.message || 'Registration failed');
      return { success: true };
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      return { success: false, message: err.response?.data?.message || err.message };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const verifyToken = async () => {
    if (!token) return;
    try {
      // Optionally, call a /me or /verify endpoint to check token validity
      const res = await api.get('/auth/me');
      setUser(res.data.user);
    } catch (err) {
      logout();
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext); 