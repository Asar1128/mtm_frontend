import axiosInstance from './axiosInstance';
import type { ApiResponse, AuthResponse, LoginRequest, RegisterRequest } from '@/types';

export const authApi = {
  register: (data: RegisterRequest) =>
    axiosInstance.post<ApiResponse<AuthResponse>>('/auth/register', data),

  login: (data: LoginRequest) =>
    axiosInstance.post<ApiResponse<AuthResponse>>('/auth/login', data),

  refresh: (refreshToken: string) =>
    axiosInstance.post<ApiResponse<{ accessToken: string }>>('/auth/refresh', { refreshToken }),

  verifyEmail: (token: string) =>
    axiosInstance.get<ApiResponse<void>>(`/auth/verify-email?token=${token}`),

  logout: () =>
    axiosInstance.post<ApiResponse<void>>('/auth/logout'),
};
