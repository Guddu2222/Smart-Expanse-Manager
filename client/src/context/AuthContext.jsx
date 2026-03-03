import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkUserLoggedIn = async () => {
      try {
        const res = await api.get('/auth/me');
        if (res.data) {
           setUser(res.data);
        } else {
           setUser(null);
        }
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkUserLoggedIn();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { email, password });
      setUser(res.data);
      navigate('/dashboard');
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  };

  const register = async (formData) => {
    try {
      const res = await api.post('/auth/register', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return res.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
  };

  const logout = async () => {
    try {
      await api.get('/auth/logout');
      setUser(null);
      navigate('/login');
    } catch (error) {
      console.error(error);
    }
  };

  const updateProfileImage = async (formData) => {
    try {
      const res = await api.put('/auth/profile-image', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      // The backend returns the full updated user object when successfully uploaded
      setUser(res.data);
      return res.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update profile image');
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfileImage, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
