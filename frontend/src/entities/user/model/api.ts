import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api/envelope";
import type { CreateUserPayload, UpdateUserPayload, User, UsersFilters } from "./types";

const BASE = "/api/v1/users";

export async function getUsers(filters: UsersFilters = {}): Promise<User[]> {
  const params: Record<string, string | number> = {};
  if (filters.team_id != null) params.team_id = filters.team_id;
  if (filters.role) params.role = filters.role;

  const { data } = await http.get<ApiEnvelope<User[]>>(`${BASE}/`, { params });
  return assertSuccess(data) ?? [];
}

export async function getUser(id: number): Promise<User> {
  const { data } = await http.get<ApiEnvelope<User>>(`${BASE}/${id}`);
  return assertSuccess(data);
}

export async function createUser(payload: CreateUserPayload): Promise<User> {
  const { data } = await http.post<ApiEnvelope<User>>(`${BASE}/`, payload);
  return assertSuccess(data);
}

export async function updateUser(id: number, payload: UpdateUserPayload): Promise<User> {
  const { data } = await http.patch<ApiEnvelope<User>>(`${BASE}/${id}`, payload);
  return assertSuccess(data);
}

export async function deleteUser(id: number): Promise<void> {
  const { data } = await http.delete<ApiEnvelope<unknown>>(`${BASE}/${id}`);
  assertSuccess(data);
}
