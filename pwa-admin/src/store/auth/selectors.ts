import type { AuthStore } from "@/store/auth/types.ts";
import { useAuthStore } from "@/store/use-auth-store.ts";

export const authSelectors = {
  email: (s: AuthStore) => s.email,
  resetPasswordCode: (s: AuthStore) => s.devResetPasswordCode,
  forgotPassword: (s: AuthStore) => s.forgotPassword,
  resetPassword: (s: AuthStore) => s.resetPassword,
};

export const useAuthResetPasswordCode = () =>
  useAuthStore(authSelectors.resetPasswordCode);
export const useAuthEmail = () => useAuthStore(authSelectors.email);
export const useAuthForgotPassword = () =>
  useAuthStore(authSelectors.forgotPassword);
export const useAuthResetPassword = () =>
  useAuthStore(authSelectors.resetPassword);
