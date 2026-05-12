import axiosInstance from './axiosInstance';
import type { ApiResponse, Notification } from '@/types';

export const notificationApi = {
  getMyNotifications: () =>
    axiosInstance.get<ApiResponse<Notification[]>>('/notifications'),

  markAsRead: (id: string) =>
    axiosInstance.put<ApiResponse<void>>(`/notifications/${id}/read`),

  markAllAsRead: () =>
    axiosInstance.put<ApiResponse<void>>('/notifications/read-all'),
};
