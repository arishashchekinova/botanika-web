'use client';

import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const expiry = localStorage.getItem('tokenExpiry');
    const username = localStorage.getItem('username');
    const userId = localStorage.getItem('userId');
    const mongoId = localStorage.getItem('userMongoId');

    const isValid = token && expiry && new Date(expiry) > new Date();
    setIsLoggedIn(!!isValid);

    if (isValid) {
      setUser({ username, userId: Number(userId), _id: mongoId });
    } else {
      setUser(null);
    }
  }, []);

  const login = (username, userId, mongoId) => {
    setIsLoggedIn(true);
    setUser({ username, userId, _id: mongoId });

    localStorage.setItem('username', username);
    localStorage.setItem('userId', userId);
    localStorage.setItem('userMongoId', mongoId);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('tokenExpiry');
    localStorage.removeItem('username');
    localStorage.removeItem('userId');
    localStorage.removeItem('userMongoId');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}