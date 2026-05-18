export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface AuthState {
  user: User | null;
  isInitialized: boolean;
  isLoading: boolean;
  isError: boolean;
  message: string;
  emailToBeVerified: string;
}

export interface AuthResponse {
  data: User;
  message: string;
  statusCode: number;
}

export interface RegisterResponse {
  data: string;
  message: string;
  statusCode: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
