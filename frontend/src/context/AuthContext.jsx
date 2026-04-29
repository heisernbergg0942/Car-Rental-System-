import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [role, setRole] = useState('user'); // 'user' | 'admin'
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const login = (selectedRole) => {
    setRole(selectedRole);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setRole('user');
  };

  const switchRole = () => {
    setRole(prev => prev === 'user' ? 'admin' : 'user');
  };

  return (
    <AuthContext.Provider value={{ role, isLoggedIn, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
