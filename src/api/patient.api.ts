import axiosInstance from './axiosInstance';
import type { ApiResponse, DoctorAvailability, AvailabilityOverride, Patient, PatientProfileRequest, CreateRatingRequest, Rating } from '@/types';

export const patientApi = {
  getProfile: () =>
    axiosInstance.get<ApiResponse<Patient>>('/patients/profile'),

  updateProfile: (data: PatientProfileRequest) =>
    axiosInstance.put<ApiResponse<Patient>>('/patients/profile', data),

  getAvailability: () =>
    axiosInstance.get<ApiResponse<DoctorAvailability[]>>('/doctors/availability'),

  updateAvailability: (data: DoctorAvailability[]) =>
    axiosInstance.put<ApiResponse<DoctorAvailability[]>>('/doctors/availability', data),

  getOverrides: () =>
    axiosInstance.get<ApiResponse<AvailabilityOverride[]>>('/doctors/availability/overrides'),

  createOverride: (data: Omit<AvailabilityOverride, 'id'>) =>
    axiosInstance.post<ApiResponse<AvailabilityOverride>>('/doctors/availability/overrides', data),

  deleteOverride: (id: string) =>
    axiosInstance.delete<ApiResponse<void>>(`/doctors/availability/overrides/${id}`),
};

export const ratingApi = {
  create: (data: CreateRatingRequest) =>
    axiosInstance.post<ApiResponse<Rating>>('/ratings', data),

  getDoctorRatings: (doctorId: string) =>
    axiosInstance.get<ApiResponse<Rating[]>>(`/doctors/${doctorId}/ratings`),
};
