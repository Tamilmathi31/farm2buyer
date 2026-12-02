import api from './api';
import { User } from '../types';

export const authService = {
  async login(emailOrPhone: string, password: string): Promise<{ token: string; user: User }> {
    const res = await api.post('/auth/login', { emailOrPhone, password });
    if (res.data.token) {
      localStorage.setItem('farm2buyer_token', res.data.token);
    }
    return res.data;
  },

  async register(data: any): Promise<{ token: string; user: User }> {
    const res = await api.post('/auth/register', data);
    if (res.data.token) {
      localStorage.setItem('farm2buyer_token', res.data.token);
    }
    return res.data;
  },

  async getMe(): Promise<{ user: User }> {
    const res = await api.get('/auth/me');
    return res.data;
  },

  async updateProfile(data: any): Promise<{ user: User }> {
    const res = await api.put('/auth/profile', data);
    return res.data;
  },

  logout(): void {
    localStorage.removeItem('farm2buyer_token');
    localStorage.removeItem('uzhavanlink_token');
  }
};

export default authService;
