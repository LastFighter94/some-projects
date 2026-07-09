import type { AuthResetPasswordBody } from "@/api/auth/types.ts";

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: string | null;
  teamId: number;
  email: string | null;
  devResetPasswordCode: string | null;
}

export interface AuthActions {
  isAuthenticated: () => boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  resetPassword: (body: AuthResetPasswordBody) => Promise<void>;

  setTokens: (access: string, refresh: string, expiresAt: string) => void;
  clearTokens: () => void;
  refresh: () => Promise<boolean>;
  getHeaders: () => Record<string, string>;
}

export type AuthStore = AuthState & AuthActions;
