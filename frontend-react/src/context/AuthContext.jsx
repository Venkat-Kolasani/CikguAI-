/**
 * Auth Context — stub (no authentication required)
 */
import React, { createContext, useContext } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const value = {
    user: { name: 'Admin', email: 'admin@cikguai.edu.my', role: 'admin', photoURL: null },
    loading: false,
    isAuthenticated: true,
    loginWithGoogle: async () => { },
    logout: async () => { },
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
