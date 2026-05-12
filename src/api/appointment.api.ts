import axiosInstance from './axiosInstance';
import type { ApiResponse, Appointment, BookAppointmentRequest, UpdateAppointmentStatusRequest } from '@/types';

export const appointmentApi = {
  book: (data: BookAppointmentRequest) =>
    axiosInstance.post<ApiResponse<Appointment>>('/appointments/book', data),

  getMyAppointments: () =>
    axiosInstance.get<ApiResponse<Appointment[]>>('/appointments/my'),

  updateStatus: (id: string, data: UpdateAppointmentStatusRequest) =>
    axiosInstance.put<ApiResponse<Appointment>>(`/appointments/${id}/status`, data),

  cancel: (id: string, reason?: string) =>
    axiosInstance.delete<ApiResponse<void>>(`/appointments/${id}/cancel`, { data: { cancellationReason: reason } }),
};
