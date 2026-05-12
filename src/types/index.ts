// ─── Enums / Roles ────────────────────────────────────────────────────────────

export type UserRole = 'PATIENT' | 'DOCTOR' | 'ADMIN';
export type ConsultationType = 'ONLINE' | 'PHYSICAL' | 'BOTH';
export type AppointmentStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED' | 'COMPLETED' | 'NO_SHOW';
export type ChatSessionStatus = 'ACTIVE' | 'CLOSED' | 'AI_HANDLING';
export type SenderType = 'PATIENT' | 'DOCTOR' | 'AI';
export type NotificationType = 'APPOINTMENT_REMINDER' | 'NEW_MESSAGE' | 'BOOKING_CONFIRMED' | 'APPOINTMENT_CANCELLED' | 'FOLLOW_UP_REMINDER';

// ─── Auth / User ──────────────────────────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// ─── API DTOs ─────────────────────────────────────────────────────────────────

export interface RegisterRequest {
  email: string;
  password: string;
  role: UserRole;
  name: string;
  phone?: string;
  city?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

// ─── Doctor ───────────────────────────────────────────────────────────────────

export interface Doctor {
  id: string;
  userId: string;
  name: string;
  specialization: string;
  city: string;
  address?: string;
  consultationType: ConsultationType;
  profilePictureUrl?: string;
  experienceYears: number;
  bio?: string;
  phone?: string;
  averageRating: number;
  totalRatings: number;
  isAvailable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DoctorProfileRequest {
  name: string;
  specialization: string;
  city: string;
  address?: string;
  consultationType: ConsultationType;
  experienceYears: number;
  bio?: string;
  phone?: string;
}

export interface DoctorSearchParams {
  specialization?: string;
  city?: string;
  consultationType?: ConsultationType;
  query?: string;
}

export interface DoctorSearchResponse {
  doctors: Doctor[];
  total: number;
  page: number;
  size: number;
}

// ─── Patient ──────────────────────────────────────────────────────────────────

export interface Patient {
  id: string;
  userId: string;
  name: string;
  phone?: string;
  city?: string;
  dateOfBirth?: string;
  gender?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PatientProfileRequest {
  name: string;
  phone?: string;
  city?: string;
  dateOfBirth?: string;
  gender?: string;
}

// ─── Availability ─────────────────────────────────────────────────────────────

export interface DoctorAvailability {
  id: string;
  doctorId: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  slotDurationMinutes: number;
  consultationType: ConsultationType;
  isActive: boolean;
}

export interface AvailabilityOverride {
  id: string;
  doctorId: string;
  overrideDate: string;
  isUnavailable: boolean;
  startTime?: string;
  endTime?: string;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
}

// ─── Appointment ──────────────────────────────────────────────────────────────

export interface Appointment {
  id: string;
  doctorId: string;
  patientId: string;
  doctor?: Doctor;
  patient?: Patient;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  consultationType: 'ONLINE' | 'PHYSICAL';
  status: AppointmentStatus;
  symptoms?: string;
  notes?: string;
  cancellationReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookAppointmentRequest {
  doctorId: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  consultationType: 'ONLINE' | 'PHYSICAL';
  symptoms?: string;
}

export interface UpdateAppointmentStatusRequest {
  status: AppointmentStatus;
  cancellationReason?: string;
}

// ─── Chat ─────────────────────────────────────────────────────────────────────

export interface ChatSession {
  id: string;
  doctorId: string;
  patientId: string;
  status: ChatSessionStatus;
  aiSummary?: string;
  doctor?: Doctor;
  patient?: Patient;
  createdAt: string;
  updatedAt: string;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  senderType: SenderType;
  senderId?: string;
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface StartChatRequest {
  doctorId: string;
}

// ─── Notification ─────────────────────────────────────────────────────────────

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

// ─── Rating ───────────────────────────────────────────────────────────────────

export interface Rating {
  id: string;
  doctorId: string;
  patientId: string;
  appointmentId: string;
  rating: number;
  review?: string;
  createdAt: string;
}

export interface CreateRatingRequest {
  doctorId: string;
  appointmentId: string;
  rating: number;
  review?: string;
}

// ─── Generic API Wrapper ──────────────────────────────────────────────────────

export interface ApiResponse<T = void> {
  success: boolean;
  message: string;
  data?: T;
}

// ─── Form Helpers ─────────────────────────────────────────────────────────────

export type FormStatus = 'idle' | 'loading' | 'success' | 'error';
