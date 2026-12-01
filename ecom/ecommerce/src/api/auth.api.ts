import { apiClient } from './apiClient';
import { API_ENDPOINTS } from './endpoints';
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from '../types/auth.type';

export const authApi = {
  login(credential: LoginRequest) {
    return apiClient.post<LoginResponse, LoginRequest>(
      API_ENDPOINTS.LOGIN_USER,
      { expiresInMins: 60, ...credential }
    );
  },

  register(payload: RegisterRequest) {
    return apiClient.post<RegisterResponse, RegisterRequest>(
      API_ENDPOINTS.REGISTER_USER,
      payload
    );
  },
};
