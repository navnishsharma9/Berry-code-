import { authApi } from '../api/auth.api';
import type { LoginRequest } from '../types/auth.type';
import axios from 'axios';

export const authService = {
  async login(credential: LoginRequest) {
    try {
      const response = await authApi.login(credential);
      if (response.data.status === 'success') {
        localStorage.setItem('token', response.data.token);
      }

      return {
        success: true,
        data: response.data,
        message: 'Login successful',
      };
    } catch (error: unknown) {
      let message = 'Something went wrong';

      if (axios.isAxiosError(error)) {
        const apiMessage = (error.response?.data as { message?: string } | undefined)?.message;
        message = apiMessage || error.message || message;
      } else if (error instanceof Error) {
        message = error.message;
      }
      console.error('Login failed:', error);

      return {
        success: false,
        data: null,
        message,
      };
    }
  },
};
