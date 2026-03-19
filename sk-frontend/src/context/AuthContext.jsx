import React, { createContext, useContext, useState, useEffect } from 'react';
import { USERS } from '../api/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage on mount
    const savedUser = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    
    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    // Find user in mock data
    let foundUser = null;
    for (const role in USERS) {
      const u = USERS[role].find(u => u.username === username);
      if (u) {
        foundUser = u;
        break;
      }
    }

    if (foundUser && password === 'password123') { // Dummy password check
      const userData = { ...foundUser, token: 'dummy-token-' + Math.random() };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(foundUser));
      localStorage.setItem('token', userData.token);
      localStorage.setItem('role', foundUser.role);
      return userData;
    } else {
      throw new Error('Invalid username or password');
    }
  };

  const register = async (studentData) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    // Simulate register
    const newUser = { ...studentData, id: 'S' + Math.floor(Math.random() * 1000), role: 'student' };
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
