import { ApiResponse } from '@/types/response.types';

export enum UserRoles {
  SUPER_ADMIN = 'SUPER_ADMIN',
  ORG_ADMIN = 'ORG_ADMIN',
  OPERATOR = 'OPERATOR',
  CONDUCTOR = 'CONDUCTOR',
  PASSENGER = 'PASSENGER',
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRoles;
}

export interface AuthState {
  user: User | null;
  isInitialized: boolean;
  isLoading: boolean;
  isError: boolean;
  message: string;
  emailToBeVerified: string;
}

export interface LoginResponse extends ApiResponse {
  data: User | string;
}

export interface AuthResponse extends ApiResponse {
  data: User;
}

export interface RegisterResponse extends ApiResponse {
  data: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
