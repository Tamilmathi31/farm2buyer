import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'FARMER' | 'BUYER' | 'ADMIN';
  district: string;
  village: string;
  avatar?: string;
  bio?: string;
  isVerified?: boolean;
  farmerProfile?: {
    id: string;
    farmName: string;
    experienceYears: number;
    totalLandAcres: number;
    isGovtVerified: boolean;
    rating: number;
    totalReviews: number;
  };
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (emailOrPhone: string, password: string) => Promise<void>;
  register: (data: any) => Promise<void>;
  updateProfile: (data: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    () => localStorage.getItem('farm2buyer_token') || localStorage.getItem('uzhavanlink_token')
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMe = async () => {
      if (token) {
        try {
          const res = await api.get('/auth/me');
          setUser(res.data.user);
        } catch (err: any) {
          console.error("Auth verify error:", err);
          if (err.response?.status === 401) {
            localStorage.removeItem('farm2buyer_token');
            localStorage.removeItem('uzhavanlink_token');
            setToken(null);
            setUser(null);
          }
        }
      }
      setLoading(false);
    };
    fetchMe();
  }, [token]);

  const login = async (emailOrPhone: string, password: string) => {
    const res = await api.post('/auth/login', { emailOrPhone, password });
    const { token: newToken, user: userData } = res.data;
    localStorage.setItem('farm2buyer_token', newToken);
    localStorage.removeItem('uzhavanlink_token');
    setToken(newToken);
    setUser(userData);
  };

  const register = async (data: any) => {
    const res = await api.post('/auth/register', data);
    const { token: newToken, user: userData } = res.data;
    localStorage.setItem('farm2buyer_token', newToken);
    localStorage.removeItem('uzhavanlink_token');
    setToken(newToken);
    setUser(userData);
  };

  const updateProfile = async (data: any) => {
    const res = await api.put('/user/profile', data);
    if (res.data.user) {
      setUser(res.data.user);
    }
  };

  const logout = () => {
    localStorage.removeItem('farm2buyer_token');
    localStorage.removeItem('uzhavanlink_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
