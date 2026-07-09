import { useMemo, useState } from "react";
import { Settings2, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button/button";
import { Switch } from "@/shared/ui/kit/switch";
import { Loader } from "@/shared/ui/loader/loader";
import { useUsersQuery, useUpdateUserMutation } from "@/features/users/model/queries";
import { useTeamsQuery } from "@/features/teams/model/queries";
import { UserFormDialog } from "@/features/users/ui/user-form-dialog";
import { DeleteUserDialog } from "@/features/users/ui/delete-user-dialog";
import { isSuperAdmin, type AuthUser } from "@/entities/auth";
import type { User } from "@/entities/user";
import { cn } from "@/shared/lib/utils";

type Props = {
  currentUser: AuthUser | null;
  /** create dialog open state controlled from outside (header button) */
  createOpen: boolean;
  onCreateOpenChange: (open: boolean) => void;
};

export function UsersList({ currentUser, createOpen, onCreateOpenChange }: Props) {
  const usersQuery = useUsersQuery();
  const teamsQuery = useTeamsQuery({ enabled: isSuperAdmin(currentUser) });
  const updateMutation = useUpdateUserMutation();

  const [editTarget, setEditTarget] = useState<User | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);

  const users = usersQuery.data ?? [];

  const teamNameById = useMemo(() => {
    const map = new Map<number, string>();
    for (const team of teamsQuery.data ?? []) {
      map.set(team.id, team.name);
    }
    return map;
  }, [teamsQuery.data]);

  const showTeamColumn = isSuperAdmin(currentUser);

  function handleToggleActive(user: User, next: boolean) {
    updateMutation.mutate({ id: user.id, payload: { is_active: next } });
  }

  return (
    <>
      <Card className="min-h-0 flex-1 py-0 gap-0 flex flex-col">
        <CardContent className="h-full min-h-0 p-0 flex-1 overflow-auto">
          {usersQuery.isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader />
            </div>
          ) : users.length === 0 ? (
            <div className="px-4 py-6 text-sm text-muted-foreground">No users</div>
          ) : (
            <ul className="divide-y">
              {users.map((u) => {
                const isSelf = u.id === currentUser?.id;
                const teamName = u.team_id != null ? teamNameById.get(u.team_id) : undefined;
                return (
                  <li key={u.id} className="flex items-center justify-between gap-2 px-4 py-3">
                    <div className="flex flex-col min-w-0">
                      <span className="text-sm truncate">User {u.email}</span>
                      {showTeamColumn && teamName ? (
                        <span className="text-xs text-muted-foreground truncate">{teamName}</span>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Switch
                        checked={u.is_active}
                        onCheckedChange={(next) => handleToggleActive(u, next)}
                        disabled={isSelf || updateMutation.isPending}
                        aria-label={u.is_active ? "Disable" : "Enable"}
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className={cn("h-8 w-8")}
                        aria-label="Edit"
                        onClick={() => setEditTarget(u)}
                      >
                        <Settings2 className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        aria-label="Delete"
                        disabled={isSelf}
                        onClick={() => setDeleteTarget(u)}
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

      <UserFormDialog
        open={createOpen}
        onOpenChange={onCreateOpenChange}
        mode="create"
        currentUser={currentUser}
      />

      <UserFormDialog
        open={editTarget != null}
        onOpenChange={(open) => {
          if (!open) setEditTarget(null);
        }}
        mode="edit"
        currentUser={currentUser}
        user={editTarget ?? undefined}
      />

      <DeleteUserDialog
        open={deleteTarget != null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        user={deleteTarget}
      />
    </>
  );
}
