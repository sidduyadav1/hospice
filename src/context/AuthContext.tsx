import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'HEALTHCARE_PROFESSIONAL' | 'ADMIN' | 'PUBLIC';
  subscriptionStatus?: 'active' | 'inactive';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (userData: any) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const login = async (email: string, password: string) => {
    setLoading(true);
    // Simulate login - in demo mode, set different user types
    setTimeout(() => {
      if (email.includes('admin')) {
        setUser({
          id: '1',
          name: 'Admin User',
          email: email,
          role: 'ADMIN'
        });
      } else {
        setUser({
          id: '2',
          name: 'Dr. Healthcare Provider',
          email: email,
          role: 'HEALTHCARE_PROFESSIONAL',
          subscriptionStatus: 'active'
        });
      }
      setLoading(false);
    }, 1000);
  };

  const logout = () => {
    setUser(null);
  };

  const register = async (userData: any) => {
    setLoading(true);
    setTimeout(() => {
      setUser({
        id: '3',
        name: userData.name,
        email: userData.email,
        role: 'HEALTHCARE_PROFESSIONAL',
        subscriptionStatus: 'active'
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};