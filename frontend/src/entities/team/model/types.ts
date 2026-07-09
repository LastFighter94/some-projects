export type Team = {
  id: number;
  name: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

export type CreateTeamPayload = {
  name: string;
};

export type UpdateTeamPayload = Partial<{
  name: string;
  is_active: boolean;
}>;

export const DEFAULT_TEAM_ID = 1;

export function isDefaultTeam(team: { id: number } | null | undefined): boolean {
  return team?.id === DEFAULT_TEAM_ID;
}
