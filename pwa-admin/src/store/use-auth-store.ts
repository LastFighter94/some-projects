import { clearCurrentUserCache } from "@/store/use-current-user-store";
import type { AuthResetPasswordBody } from "@/api/auth/types.ts";
import { DEV_RESET_PASSWORD_CODE } from "@/lib/constants/mocks.ts";
import type { AuthState, AuthStore } from "@/store/auth/types.ts";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { apiRequest, setAuthProvider } from "@/lib/api/client";
import { API } from "@/lib/api/config";
import {
  forgotPasswordApi,
  loginApi,
  logoutApi,
  resetPasswordApi,
} from "@/api/auth";
import type { ApiError } from "@/lib/api/types";
import { ApiException } from "@/lib/api/types";

const INITIAL: AuthState = {
  accessToken: null,
  refreshToken: null,
  expiresAt: null,
  teamId: 1,
  email: null,
  devResetPasswordCode: null,
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      ...INITIAL,

      isAuthenticated: () => get().accessToken !== null,

      login: async (email, password) => {
        clearCurrentUserCache();
        const tokens = await loginApi(email, password);
        get().setTokens(
          tokens.access_token,
          tokens.refresh_token,
          tokens.expires_at,
        );
        set({ email });
      },

      logout: async () => {
        const { refreshToken } = get();
        try {
          if (refreshToken) await logoutApi(refreshToken);
        } finally {
          clearCurrentUserCache();
          get().clearTokens();
        }
      },

      /** Отправляем письмо на email с кодом для сброса пароля */
      forgotPassword: async (email) => {
        const { dev_code } = await forgotPasswordApi(email);

        set({ devResetPasswordCode: dev_code || DEV_RESET_PASSWORD_CODE });
      },

      /** Задаем новый пароль, используя код для сброса пароля из email */
      resetPassword: async (body: AuthResetPasswordBody) => {
        await resetPasswordApi(body);
      },

      setTokens: (accessToken, refreshToken, expiresAt) =>
        set({ accessToken, refreshToken, expiresAt }),

      // TODO: call router.invalidate() here so TanStack Router re-runs beforeLoad
      // guards and redirects to /login when the refresh token is invalid.
      // Requires passing the router instance in or using a router singleton.
      clearTokens: () => {
        clearCurrentUserCache();
        set(INITIAL);
      },

      refresh: async () => {
        const { refreshToken, setTokens, clearTokens } = get();
        if (!refreshToken) return false;
        try {
          const data = await apiRequest<{
            access_token: string;
            refresh_token: string;
            expires_at: string;
          }>(API.refresh, {
            method: "POST",
            body: { refresh_token: refreshToken },
          });
          setTokens(data.access_token, data.refresh_token, data.expires_at);
          return true;
        } catch (err) {
          if (
            err instanceof ApiException &&
            (err.error as ApiError).code === "auth.token_reuse"
          ) {
            clearTokens();
          }
          clearTokens();
          return false;
        }
      },

      getHeaders: () => {
        const { accessToken, teamId } = get();
        const headers: Record<string, string> = {};
        if (accessToken) headers["Authorization"] = `Bearer ${accessToken}`;
        if (teamId) headers["X-Team-Id"] = String(teamId);
        return headers;
      },
    }),
    {
      name: "auth-storage",

      /** Не храним dev данные в localStorage во избежание утечки */
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- omit dev field from persist
      partialize: ({ devResetPasswordCode, ...state }) => state,
    },
  ),
);

// Register auth provider so apiRequest can inject headers and auto-refresh
// without creating a circular import at module init time.
setAuthProvider({
  getHeaders: () => useAuthStore.getState().getHeaders(),
  refresh: () => useAuthStore.getState().refresh(),
});
