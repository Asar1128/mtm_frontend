import axiosInstance from './axiosInstance';
import type { User, ApiResponse } from '@/types';

export const userApi = {
  getMe: () =>
    axiosInstance.get<ApiResponse<User>>('/users/me'),

  updateProfile: (data: Partial<User>) =>
    axiosInstance.put<ApiResponse<User>>('/users/me', data),
};
