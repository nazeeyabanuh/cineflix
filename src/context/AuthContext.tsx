import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  name: string;
  email: string;
  gender: string;
  subscriptionType: 'free' | 'paid';
  password: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (userData: Omit<User, 'password'> & { password: string }) => void;
  upgradeSubscription: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('netflick_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const isAuthenticated = !!user;

  const login = (email: string, password: string): boolean => {
    try {
      const usersRaw = localStorage.getItem('netflick_users');
      const users: User[] = usersRaw ? JSON.parse(usersRaw) : [];
      const found = users.find(u => u.email === email && u.password === password);
      if (found) {
        setUser(found);
        localStorage.setItem('netflick_user', JSON.stringify(found));
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('netflick_user');
  };

  const register = (userData: User) => {
    try {
      const usersRaw = localStorage.getItem('netflick_users');
      const users: User[] = usersRaw ? JSON.parse(usersRaw) : [];
      users.push(userData);
      localStorage.setItem('netflick_users', JSON.stringify(users));
    } catch {
      // handle error
    }
  };

  const upgradeSubscription = () => {
    if (!user) return;
    const upgraded = { ...user, subscriptionType: 'paid' as const };
    setUser(upgraded);
    localStorage.setItem('netflick_user', JSON.stringify(upgraded));
    // Also update in users list
    try {
      const usersRaw = localStorage.getItem('netflick_users');
      const users: User[] = usersRaw ? JSON.parse(usersRaw) : [];
      const idx = users.findIndex(u => u.email === upgraded.email);
      if (idx !== -1) {
        users[idx] = upgraded;
        localStorage.setItem('netflick_users', JSON.stringify(users));
      }
    } catch {
      // handle error
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register, upgradeSubscription }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
