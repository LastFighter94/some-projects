import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/ui/kit/alert-dialog";
import type { Team } from "@/entities/team";
import { useDeleteTeamMutation } from "@/features/teams/model/queries";
import { ApiError } from "@/shared/api/api-error";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  team: Team | null;
  onDeleted?: () => void;
};

function mapError(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.status === 409) return "Reassign users, proxies, parsers and API keys before deleting";
    if (err.status === 400) return err.message || "Team cannot be deleted";
    return err.message || "Error";
  }
  if (err instanceof Error) return err.message;
  return "Error";
}

export function DeleteTeamDialog({ open, onOpenChange, team, onDeleted }: Props) {
  const deleteMutation = useDeleteTeamMutation();
  const [error, setError] = useState<string | null>(null);

  function handleDelete() {
    if (!team) return;
    setError(null);
    deleteMutation.mutate(team.id, {
      onSuccess: () => {
        onDeleted?.();
        onOpenChange(false);
      },
      onError: (err) => setError(mapError(err)),
    });
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) setError(null);
        onOpenChange(next);
      }}
    >
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete team {team?.name ?? ""}?</AlertDialogTitle>
          {error ? (
            <AlertDialogDescription className="text-destructive">{error}</AlertDialogDescription>
          ) : null}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteMutation.isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            disabled={deleteMutation.isPending}
            onClick={(e) => {
              e.preventDefault();
              handleDelete();
            }}
          >
            {deleteMutation.isPending ? "..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
