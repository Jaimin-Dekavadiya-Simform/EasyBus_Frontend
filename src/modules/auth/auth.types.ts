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

export interface LoginCredentials {
  email: string;
  password: string;
}
