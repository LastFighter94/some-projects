import type { ApiResponse } from "@/lib/api/types.ts";
import type {
  AuthForgotPasswordResponse,
  AuthMeResponse,
  AuthResetPasswordBody,
  AuthTokens,
  ChangePasswordBody,
} from "./types.ts";
import { apiRequest } from "@/lib/api/client";
import { API, MOCK_MODE } from "@/lib/api/config";

function mockTokens(): AuthTokens {
  return {
    access_token: "mock.access.token",
    refresh_token: "mock.refresh.token",
    expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  };
}

export async function loginApi(
  email: string,
  password: string,
): Promise<AuthTokens> {
  if (MOCK_MODE) {
    if (!email || !password) {
      throw new Error("auth.bad_request");
    }
    return mockTokens();
  }
  return apiRequest<AuthTokens>(API.login, {
    method: "POST",
    body: { email, password },
  });
}

export async function logoutApi(refreshToken: string): Promise<void> {
  if (MOCK_MODE) return;
  await apiRequest<{ ok: boolean }>(API.logout, {
    method: "POST",
    body: { refresh_token: refreshToken },
  });
}

export async function forgotPasswordApi(
  email: string,
): Promise<AuthForgotPasswordResponse> {
  return apiRequest<AuthForgotPasswordResponse>(API.forgotPassword, {
    method: "POST",
    body: { email },
  });
}

/** Responses:
 *  200 {ok:true}
 *  401 invalid/expired code
 *  422 weak password (<8) — revokes all sessions on success */
export async function resetPasswordApi(
  body: AuthResetPasswordBody,
): Promise<ApiResponse> {
  return apiRequest<ApiResponse>(API.resetPassword, {
    method: "POST",
    body,
  });
}

export async function getMeApi(): Promise<AuthMeResponse> {
  if (MOCK_MODE) {
    return {
      id: 1,
      email: "admin@example.com",
      role: "admin",
      name: "Dmitry",
    };
  }
  return apiRequest<AuthMeResponse>(API.me);
}

/** 401 — неверный текущий пароль; 422 — слабый пароль (<8) */
export async function changePasswordApi(
  body: ChangePasswordBody,
): Promise<ApiResponse> {
  const current_password = body.current_password.trim();
  const new_password = body.new_password.trim();

  if (MOCK_MODE) {
    if (!current_password || new_password.length < 8) {
      throw new Error("auth.bad_request");
    }
    return { ok: true };
  }
  return apiRequest<ApiResponse>(API.changePassword, {
    method: "PATCH",
    body: { current_password, new_password },
  });
}
