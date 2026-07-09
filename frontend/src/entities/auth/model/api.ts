import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api/envelope";
import type { AuthUser, LoginRequest, LoginResponseData, MePatch } from "./types";

export async function login(payload: LoginRequest): Promise<LoginResponseData> {
  const { data } = await http.post<ApiEnvelope<LoginResponseData>>("/api/v1/auth/login", payload, {
    headers: { "X-Skip-Auth-Redirect": "1" },
  });
  return assertSuccess(data);
}

export async function googleInit(): Promise<{ url: string }> {
  const { data } = await http.get<ApiEnvelope<{ url: string }>>("/api/v1/auth/google/init");
  return assertSuccess(data);
}

export async function getMe(): Promise<AuthUser> {
  const { data } = await http.get<ApiEnvelope<AuthUser>>("/api/v1/auth/me", {
    headers: { "X-Skip-Auth-Redirect": "1" },
  });
  return assertSuccess(data);
}

export async function patchMe(payload: MePatch): Promise<AuthUser> {
  const { data } = await http.patch<ApiEnvelope<AuthUser>>("/api/v1/auth/me", payload);
  return assertSuccess(data);
}

export async function logoutRequest(): Promise<void> {
  try {
    await http.post("/api/v1/auth/logout");
  } catch {
    // best-effort: JWT stateless, ignore network/server errors
  }
}
