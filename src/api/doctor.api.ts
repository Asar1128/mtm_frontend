import axiosInstance from './axiosInstance';
import type { ApiResponse, Doctor, DoctorProfileRequest, DoctorSearchParams, DoctorSearchResponse, TimeSlot } from '@/types';

export const doctorApi = {
  search: (params: DoctorSearchParams) =>
    axiosInstance.get<ApiResponse<DoctorSearchResponse>>('/doctors/search', { params }),

  aiSearch: (query: string) =>
    axiosInstance.post<ApiResponse<DoctorSearchResponse>>('/doctors/ai-search', { query }),

  getById: (id: string) =>
    axiosInstance.get<ApiResponse<Doctor>>(`/doctors/${id}`),

  updateProfile: (data: DoctorProfileRequest) =>
    axiosInstance.put<ApiResponse<Doctor>>('/doctors/profile', data),

  getAvailability: (doctorId: string, date: string) =>
    axiosInstance.get<ApiResponse<TimeSlot[]>>(`/doctors/${doctorId}/availability`, { params: { date } }),

  uploadProfilePicture: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return axiosInstance.post<ApiResponse<{ url: string }>>('/doctors/profile-picture', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
