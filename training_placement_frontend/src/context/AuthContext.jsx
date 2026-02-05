import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("tpms_user"));
      if (!raw) return null;
      // Normalize stored user to provide consistent fields
      const name = raw.fullName || raw.name || raw.full_name || '';
      return {
        ...raw,
        name,
        fullName: raw.fullName || name,
        full_name: raw.full_name || name,
      };
    } catch { return null; }
  });

  useEffect(() => {
    if (user) localStorage.setItem("tpms_user", JSON.stringify(user));
    else localStorage.removeItem("tpms_user");
  }, [user]);

  const login = (userData) => {
    const name = userData.fullName || userData.name || userData.full_name || '';
    const normalized = {
      ...userData,
      name,
      fullName: userData.fullName || name,
      full_name: userData.full_name || name,
      // keep original role but ensure consistent casing helpers
      role: userData.role,
      role_lower: (userData.role || '').toString().toLowerCase(),
      role_upper: (userData.role || '').toString().toUpperCase()
    };
    setUser(normalized);
  };
  const logout = () => setUser(null);

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
