import { useMemo, useState, type FormEvent } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/kit/dialog";
import { Button } from "@/shared/ui/kit/button/button";
import { LabeledInput } from "@/shared/ui/labeled-input/labeled-input";
import { Input } from "@/shared/ui/kit/input";
import { Search } from "lucide-react";
import type { Team } from "@/entities/team";
import { useUsersQuery, useUpdateUserMutation } from "@/features/users/model/queries";
import { useCreateTeamMutation, useUpdateTeamMutation } from "@/features/teams/model/queries";
import { ApiError } from "@/shared/api/api-error";

type Mode = "create" | "edit";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: Mode;
  team?: Team;
  onSubmitted?: (team: Team) => void;
};

export function TeamFormDialog({ open, onOpenChange, mode, team, onSubmitted }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        {open ? (
          <TeamFormBody
            mode={mode}
            team={team}
            onClose={() => onOpenChange(false)}
            onSubmitted={onSubmitted}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

type BodyProps = {
  mode: Mode;
  team?: Team;
  onClose: () => void;
  onSubmitted?: (team: Team) => void;
};

function TeamFormBody({ mode, team, onClose, onSubmitted }: BodyProps) {
  const isCreate = mode === "create";

  const usersQuery = useUsersQuery();
  const allUsers = useMemo(() => usersQuery.data ?? [], [usersQuery.data]);

  const initial = useMemo(() => {
    if (isCreate || !team) {
      return { name: "", adminId: null as number | null, members: new Set<number>() };
    }
    const teamUsers = allUsers.filter((u) => u.team_id === team.id);
    const admin = teamUsers.find((u) => u.role === "team_admin");
    return {
      name: team.name,
      adminId: admin?.id ?? null,
      members: new Set(teamUsers.filter((u) => u.role !== "team_admin").map((u) => u.id)),
    };
  }, [isCreate, team, allUsers]);

  const [name, setName] = useState(initial.name);
  const [adminId, setAdminId] = useState<number | null>(initial.adminId);
  const [memberIds, setMemberIds] = useState<Set<number>>(initial.members);
  const [adminQuery, setAdminQuery] = useState("");
  const [usersQuerySearch, setUsersQuerySearch] = useState("");
  const [error, setError] = useState<string | null>(null);

  const createTeam = useCreateTeamMutation();
  const updateTeam = useUpdateTeamMutation();
  const updateUser = useUpdateUserMutation();
  const isSubmitting = createTeam.isPending || updateTeam.isPending || updateUser.isPending;

  const candidateAdmins = useMemo(() => {
    const q = adminQuery.trim().toLowerCase();
    return allUsers
      .filter((u) => u.role === "team_admin" || u.id === adminId)
      .filter((u) => (q ? u.email.toLowerCase().includes(q) : true));
  }, [allUsers, adminQuery, adminId]);

  const candidateMembers = useMemo(() => {
    const q = usersQuerySearch.trim().toLowerCase();
    return allUsers
      .filter((u) => u.role === "user" || u.role === "guest" || memberIds.has(u.id))
      .filter((u) => (q ? u.email.toLowerCase().includes(q) : true));
  }, [allUsers, usersQuerySearch, memberIds]);

  const canSubmit = name.trim().length > 0 && !isSubmitting;

  function toggleMember(id: number) {
    setMemberIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function mapError(err: unknown): string {
    if (err instanceof ApiError) {
      if (err.status === 409) return "Team has dependent entities";
      if (err.status === 403) return "You don't have permission to perform this action";
      if (err.status === 400) return err.message || "Invalid data";
      return err.message || "Error";
    }
    if (err instanceof Error) return err.message;
    return "Error";
  }

  async function reassignMembers(targetTeam: Team) {
    const tasks: Promise<unknown>[] = [];

    if (adminId != null) {
      const adminUser = allUsers.find((u) => u.id === adminId);
      if (adminUser && (adminUser.team_id !== targetTeam.id || adminUser.role !== "team_admin")) {
        tasks.push(
          updateUser.mutateAsync({
            id: adminId,
            payload: { team_id: targetTeam.id, role: "team_admin" },
          }),
        );
      }
    }

    for (const id of memberIds) {
      if (id === adminId) continue;
      const u = allUsers.find((x) => x.id === id);
      if (!u) continue;
      if (u.team_id !== targetTeam.id) {
        tasks.push(
          updateUser.mutateAsync({
            id,
            payload: { team_id: targetTeam.id },
          }),
        );
      }
    }

    if (tasks.length > 0) {
      await Promise.all(tasks);
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setError(null);

    try {
      let resultTeam: Team;
      if (isCreate) {
        resultTeam = await createTeam.mutateAsync({ name: name.trim() });
      } else if (team) {
        resultTeam =
          name.trim() !== team.name
            ? await updateTeam.mutateAsync({
                id: team.id,
                payload: { name: name.trim() },
              })
            : team;
      } else {
        return;
      }

      await reassignMembers(resultTeam);
      onSubmitted?.(resultTeam);
      onClose();
    } catch (err) {
      setError(mapError(err));
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{isCreate ? "Create team" : "Edit team"}</DialogTitle>
      </DialogHeader>

      <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
        <LabeledInput
          label="Team name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Team 1"
          autoFocus
        />

        <div className="flex flex-col">
          <div className="text-sm mb-2">Select admin</div>
          <div className="relative mb-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search"
              value={adminQuery}
              onChange={(e) => setAdminQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="rounded-md border max-h-40 overflow-y-auto">
            {candidateAdmins.length === 0 ? (
              <div className="px-3 py-2 text-xs text-muted-foreground">No matches</div>
            ) : (
              candidateAdmins.map((u) => (
                <label
                  key={u.id}
                  className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-muted text-sm"
                >
                  <input
                    type="radio"
                    name="team-admin"
                    checked={adminId === u.id}
                    onChange={() => setAdminId(u.id)}
                  />
                  <span>{u.email}</span>
                </label>
              ))
            )}
          </div>
        </div>

        <div className="flex flex-col">
          <div className="text-sm mb-2">Select members</div>
          <div className="relative mb-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search"
              value={usersQuerySearch}
              onChange={(e) => setUsersQuerySearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="rounded-md border max-h-40 overflow-y-auto">
            {candidateMembers.length === 0 ? (
              <div className="px-3 py-2 text-xs text-muted-foreground">No matches</div>
            ) : (
              candidateMembers.map((u) => (
                <label
                  key={u.id}
                  className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-muted text-sm"
                >
                  <input
                    type="checkbox"
                    checked={memberIds.has(u.id)}
                    onChange={() => toggleMember(u.id)}
                  />
                  <span>{u.email}</span>
                </label>
              ))
            )}
          </div>
        </div>

        {error ? (
          <div
            className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2"
            role="alert"
          >
            {error}
          </div>
        ) : null}

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={!canSubmit}>
            {isSubmitting ? "..." : isCreate ? "Create" : "Save"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
}
