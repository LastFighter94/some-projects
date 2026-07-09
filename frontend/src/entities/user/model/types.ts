import type { Role } from "@/entities/auth";

export type User = {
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

export type UsersFilters = {
  team_id?: number;
  role?: Role;
};

export type CreateUserPayload = {
  email: string;
  password: string;
  role: Role;
  team_id?: number;
  telegram_id?: string | null;
  is_active?: boolean;
};

export type UpdateUserPayload = Partial<{
  email: string;
  password: string;
  role: Role;
  team_id: number;
  telegram_id: string | null;
  is_active: boolean;
}>;
