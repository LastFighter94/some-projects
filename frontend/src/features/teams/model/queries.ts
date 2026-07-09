import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createTeam,
  deleteTeam,
  getTeams,
  getTeamSilent,
  updateTeam,
  type CreateTeamPayload,
  type Team,
  type UpdateTeamPayload,
} from "@/entities/team";
import { useNotifyStore } from "@/shared/model/notify.store";
import { getErrorMessage } from "@/shared/lib/get-error-message";

export const teamsKey = () => ["teams"] as const;
export const teamKey = (id: number) => ["team", id] as const;

export function useTeamsQuery(options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: teamsKey(),
    queryFn: () => getTeams(),
    enabled: options?.enabled ?? true,
  });
}

export function useTeamSilentQuery(id: number | null | undefined) {
  return useQuery({
    queryKey: id != null ? teamKey(id) : ["team", "none"],
    queryFn: () => getTeamSilent(id as number),
    enabled: id != null,
    retry: false,
  });
}

function notifyError(title: string, error: unknown) {
  useNotifyStore.getState().show({
    type: "error",
    title,
    message: getErrorMessage(error),
  });
}

function notifySuccess(title: string, message?: string) {
  useNotifyStore.getState().show({
    type: "success",
    title,
    message: message ?? "",
  });
}

export function useCreateTeamMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateTeamPayload) => createTeam(payload),
    onSuccess: (team) => {
      void qc.invalidateQueries({ queryKey: teamsKey() });
      notifySuccess("Team created", team.name);
    },
    onError: (error) => notifyError("Failed to create team", error),
  });
}

export function useUpdateTeamMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }: { id: number; payload: UpdateTeamPayload }) =>
      updateTeam(id, payload),
    onSuccess: (team) => {
      void qc.invalidateQueries({ queryKey: teamsKey() });
      void qc.setQueryData<Team[] | undefined>(teamsKey(), (prev) =>
        prev ? prev.map((t) => (t.id === team.id ? team : t)) : prev,
      );
      notifySuccess("Changes saved");
    },
    onError: (error) => notifyError("Failed to save team", error),
  });
}

export function useDeleteTeamMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteTeam(id),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: teamsKey() });
      void qc.invalidateQueries({ queryKey: ["users"] });
      notifySuccess("Team deleted");
    },
    onError: (error) => notifyError("Failed to delete team", error),
  });
}
