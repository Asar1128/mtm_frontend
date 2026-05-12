import axiosInstance from './axiosInstance';
import type { ApiResponse, ContactRequest } from '@/types';

export const contactApi = {
  send: (data: ContactRequest) =>
    axiosInstance.post<ApiResponse>('/contact', data),
};
