import axiosInstance from './axiosInstance';
import type { ApiResponse, ChatSession, ChatMessage, StartChatRequest } from '@/types';

export const chatApi = {
  getSessions: () =>
    axiosInstance.get<ApiResponse<ChatSession[]>>('/chat/sessions'),

  getMessages: (sessionId: string) =>
    axiosInstance.get<ApiResponse<ChatMessage[]>>(`/chat/sessions/${sessionId}/messages`),

  startSession: (data: StartChatRequest) =>
    axiosInstance.post<ApiResponse<ChatSession>>('/chat/sessions', data),

  markAsRead: (sessionId: string) =>
    axiosInstance.put<ApiResponse<void>>(`/chat/sessions/${sessionId}/read`),
};
