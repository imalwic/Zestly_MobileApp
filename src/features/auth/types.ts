export type AuthStatus = 'checking' | 'signedIn' | 'signedOut';

export interface AuthUser {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  avatarUri?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface DummyJsonLoginResponse {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  accessToken: string;
  refreshToken?: string;
}

export interface RegisterRequest {
  fullName: string;
  username: string;
  email: string;
  password: string;
}

export interface DummyJsonRegisterResponse {
  id: number;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
}
