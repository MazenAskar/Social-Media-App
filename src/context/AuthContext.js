import React, { createContext, useContext, useState, useEffect } from 'react';
import { userAPI } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const savedUserId = localStorage.getItem('userId');
    if (savedUserId) {
      loadUserData(parseInt(savedUserId));
    } else {
      setLoading(false);
    }
  }, []);

  const loadUserData = async (userId) => {
    try {
      const response = await userAPI.getUserData(userId);
      if (response.data && response.data.length > 0) {
        setUser(response.data[0]);
        localStorage.setItem('userId', userId);
      } else {
        logout();
      }
    } catch (error) {
      console.error('Error loading user data:', error);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const response = await userAPI.signIn(email, password);
      const userId = response.data;
      await loadUserData(userId);
      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Login failed' 
      };
    }
  };

  const signup = async (name, email, password) => {
    try {
      const response = await userAPI.signUp(name, email, password);
      const userId = response.data.id;
      await loadUserData(userId);
      return { success: true };
    } catch (error) {
      console.error('Signup error:', error);
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Signup failed' 
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userId');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
