import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const admin = localStorage.getItem('adminAuth');
    if (admin) setIsAuthenticated(true);
  }, []);

  const login = (username, password, role) => {
    localStorage.setItem('adminAuth', 'true');
    localStorage.setItem('userRole', role);
    localStorage.setItem('userName', username);
    setIsAuthenticated(true);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('adminAuth');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
