import axios from 'axios';
import { authApi } from '../api/auth.api';
import type {
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '../types/auth.type';

interface AuthResult {
  success: boolean;
  user: AuthUser | null;
  token: string | null;
  message: string;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const apiMessage = (error.response?.data as { message?: string } | undefined)
      ?.message;
    return apiMessage || error.message || fallback;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}

export const authService = {
  async login(credential: LoginRequest): Promise<AuthResult> {
    try {
      const response = await authApi.login(credential);
      const data = response.data;
      const token = data.accessToken ?? data.token ?? null;
      if (token) {
        localStorage.setItem('token', token);
      }

      const user: AuthUser = {
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        image: data.image,
      };

      return {
        success: true,
        user,
        token,
        message: 'Welcome back',
      };
    } catch (error: unknown) {
      return {
        success: false,
        user: null,
        token: null,
        message: extractErrorMessage(error, 'Invalid username or password'),
      };
    }
  },

  async register(payload: RegisterRequest): Promise<AuthResult> {
    try {
      const response = await authApi.register(payload);
      const data = response.data;
      const sessionToken = `dummyjson-registered-${data.id}-${Date.now()}`;
      localStorage.setItem('token', sessionToken);

      const user: AuthUser = {
        id: data.id,
        username: data.username || payload.username,
        email: data.email || payload.email,
        firstName: data.firstName || payload.firstName,
        lastName: data.lastName || payload.lastName,
        image: data.image,
      };

      return {
        success: true,
        user,
        token: sessionToken,
        message: 'Account created successfully',
      };
    } catch (error: unknown) {
      return {
        success: false,
        user: null,
        token: null,
        message: extractErrorMessage(error, 'Unable to create account'),
      };
    }
  },
};
