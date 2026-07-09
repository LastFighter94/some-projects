import type { ApiResponse } from "@/lib/api/types.ts";

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
  expires_at: string;
}

export interface AuthForgotPasswordResponse extends ApiResponse {
  /** Code to reset password (only in dev mode)
   * @example "000000" */
  dev_code: string;
}

export interface AuthResetPasswordBody {
  /** @example "admin@example.com" */
  email: string;

  /** Code to reset password
   * @example "000000" */
  code: string;

  /**  @example "newsecret1" */
  new_password: string;
}

export interface AuthMeResponse {
  id: number;
  email: string;
  role: string;
  name: string;
  status?: string;
}

export interface ChangePasswordBody {
  current_password: string;
  new_password: string;
}
