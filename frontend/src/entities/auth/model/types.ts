export type Role = "super_admin" | "team_admin" | "user" | "guest";

export type AuthUser = {
  id: number;
  email: string;
  role: Role;
  team_id: number | null;
  telegram_id: string | null;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
  last_login_at?: string | null;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponseData = {
  token: string;
  expires_at: string;
  user: AuthUser;
};

export type MePatch = {
  password?: string;
  telegram_id?: string | null;
  team_id?: number;
};
