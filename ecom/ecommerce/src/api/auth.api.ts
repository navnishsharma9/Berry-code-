import { apiClient } from './apiClient';
import type { LoginRequest, LoginResponse } from '../types/auth.type';
import { API_ENDPOINTS } from './endpoints';

export const authApi = {
  login(credential: LoginRequest) {
    return apiClient.post<LoginResponse, LoginRequest>(
      API_ENDPOINTS.LOGIN_USER,
      credential
    );
  },
};
