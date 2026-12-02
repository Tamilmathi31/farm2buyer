import api from './api';
import { ChatMessage } from '../types';

export const chatService = {
  async getConversations(): Promise<{ conversations: any[] }> {
    const res = await api.get('/chat/conversations');
    return res.data;
  },

  async getMessages(otherUserId: string, listingId?: string): Promise<{ messages: ChatMessage[] }> {
    const params = listingId ? `?listingId=${listingId}` : '';
    const res = await api.get(`/chat/messages/${otherUserId}${params}`);
    return res.data;
  },

  async sendMessage(receiverId: string, text: string, listingId?: string): Promise<{ message: ChatMessage }> {
    const res = await api.post('/chat/send', { receiverId, text, listingId });
    return res.data;
  }
};

export default chatService;
