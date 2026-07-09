import { useState } from "react";
import { Settings2, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button/button";
import { Switch } from "@/shared/ui/kit/switch";
import { Loader } from "@/shared/ui/loader/loader";
import { useTeamsQuery, useUpdateTeamMutation } from "@/features/teams/model/queries";
import { TeamFormDialog } from "@/features/teams/ui/team-form-dialog";
import { DeleteTeamDialog } from "@/features/teams/ui/delete-team-dialog";
import { isDefaultTeam, type Team } from "@/entities/team";

type Props = {
  createOpen: boolean;
  onCreateOpenChange: (open: boolean) => void;
};

export function TeamsList({ createOpen, onCreateOpenChange }: Props) {
  const teamsQuery = useTeamsQuery();
  const updateMutation = useUpdateTeamMutation();

  const [editTarget, setEditTarget] = useState<Team | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Team | null>(null);

  const teams = teamsQuery.data ?? [];

  function handleToggleActive(team: Team, next: boolean) {
    updateMutation.mutate({ id: team.id, payload: { is_active: next } });
  }

  return (
    <>
      <Card className="min-h-0 flex-1 py-0 gap-0 flex flex-col">
        <CardContent className="h-full min-h-0 p-0 flex-1 overflow-auto">
          {teamsQuery.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader />
            </div>
          ) : teams.length === 0 ? (
            <div className="px-4 py-6 text-sm text-muted-foreground">No teams</div>
          ) : (
            <ul className="divide-y">
              {teams.map((team) => {
                const isDefault = isDefaultTeam(team);
                return (
                  <li key={team.id} className="flex items-center justify-between gap-2 px-4 py-3">
                    <span className="text-sm truncate">{team.name}</span>
                    <div className="flex items-center gap-2 shrink-0">
                      <Switch
                        checked={team.is_active}
                        onCheckedChange={(next) => handleToggleActive(team, next)}
                        disabled={isDefault || updateMutation.isPending}
                        aria-label={team.is_active ? "Disable" : "Enable"}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        aria-label="Edit"
                        onClick={() => setEditTarget(team)}
                      >
                        <Settings2 className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        aria-label="Delete"
                        disabled={isDefault}
                        onClick={() => setDeleteTarget(team)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </CardContent>
      </Card>

      <TeamFormDialog open={createOpen} onOpenChange={onCreateOpenChange} mode="create" />

      <TeamFormDialog
        open={editTarget != null}
        onOpenChange={(open) => {
          if (!open) setEditTarget(null);
        }}
        mode="edit"
        team={editTarget ?? undefined}
      />

      <DeleteTeamDialog
        open={deleteTarget != null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        team={deleteTarget}
      />
    </>
  );
}
