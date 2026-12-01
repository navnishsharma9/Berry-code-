import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '../services/auth.service';
import type {
  AuthUser,
  LoginRequest,
  RegisterRequest,
} from '../types/auth.type';

export type AuthMode = 'login' | 'register';

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  authLoading: boolean;
  authError: string | null;
  authModalOpen: boolean;
  authModalMode: AuthMode;
  login: (credential: LoginRequest) => Promise<boolean>;
  register: (payload: RegisterRequest) => Promise<boolean>;
  logout: () => void;
  openAuthModal: (mode?: AuthMode) => void;
  closeAuthModal: () => void;
  setAuthModalMode: (mode: AuthMode) => void;
  clearAuthError: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      authLoading: false,
      authError: null,
      authModalOpen: false,
      authModalMode: 'login',

      login: async (credential) => {
        set({ authLoading: true, authError: null });
        const result = await authService.login(credential);
        if (result.success && result.user) {
          set({
            user: result.user,
            token: result.token,
            authLoading: false,
            authError: null,
            authModalOpen: false,
          });
          return true;
        }
        set({
          authLoading: false,
          authError: result.message,
        });
        return false;
      },

      register: async (payload) => {
        set({ authLoading: true, authError: null });
        const result = await authService.register(payload);
        if (result.success && result.user) {
          set({
            user: result.user,
            token: result.token,
            authLoading: false,
            authError: null,
            authModalOpen: false,
          });
          return true;
        }
        set({
          authLoading: false,
          authError: result.message,
        });
        return false;
      },

      logout: () => {
        localStorage.removeItem('token');
        set({
          user: null,
          token: null,
          authError: null,
        });
      },

      openAuthModal: (mode = 'login') =>
        set({
          authModalOpen: true,
          authModalMode: mode,
          authError: null,
        }),

      closeAuthModal: () =>
        set({
          authModalOpen: false,
          authError: null,
        }),

      setAuthModalMode: (mode) =>
        set({
          authModalMode: mode,
          authError: null,
        }),

      clearAuthError: () => set({ authError: null }),
    }),
    {
      name: 'kanso_ecom_auth_v1',
      partialize: (state) => ({ user: state.user, token: state.token }),
    }
  )
);
