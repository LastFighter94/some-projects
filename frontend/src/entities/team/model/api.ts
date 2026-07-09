import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api/envelope";
import type { CreateTeamPayload, Team, UpdateTeamPayload } from "./types";

const BASE = "/api/v1/teams";

export async function getTeams(): Promise<Team[]> {
  const { data } = await http.get<ApiEnvelope<Team[]>>(`${BASE}/`);
  return assertSuccess(data) ?? [];
}

export async function getTeam(id: number): Promise<Team> {
  const { data } = await http.get<ApiEnvelope<Team>>(`${BASE}/${id}`);
  return assertSuccess(data);
}

export async function getTeamSilent(id: number): Promise<Team> {
  const { data } = await http.get<ApiEnvelope<Team>>(`${BASE}/${id}`, {
    headers: { "X-Skip-Error-Toast": "1" },
  });
  return assertSuccess(data);
}

export async function createTeam(payload: CreateTeamPayload): Promise<Team> {
  const { data } = await http.post<ApiEnvelope<Team>>(`${BASE}/`, payload);
  return assertSuccess(data);
}

export async function updateTeam(id: number, payload: UpdateTeamPayload): Promise<Team> {
  const { data } = await http.patch<ApiEnvelope<Team>>(`${BASE}/${id}`, payload);
  return assertSuccess(data);
}

export async function deleteTeam(id: number): Promise<void> {
  const { data } = await http.delete<ApiEnvelope<unknown>>(`${BASE}/${id}`);
  assertSuccess(data);
}
