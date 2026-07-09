import { useMemo, useState, type FormEvent } from "react";
import { Copy, RefreshCw } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/kit/dialog";
import { Button } from "@/shared/ui/kit/button/button";
import { LabeledInput } from "@/shared/ui/labeled-input/labeled-input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import { isSuperAdmin, isTeamAdmin, type AuthUser, type Role } from "@/entities/auth";
import type { CreateUserPayload, UpdateUserPayload, User } from "@/entities/user";
import { generatePassword } from "@/shared/lib/generate-password";
import { copyToClipboard } from "@/shared/lib/copy-to-clipboard";
import { useTeamsQuery } from "@/features/teams/model/queries";
import { useCreateUserMutation, useUpdateUserMutation } from "@/features/users/model/queries";
import { ApiError } from "@/shared/api/api-error";

type Mode = "create" | "edit";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: Mode;
  currentUser: AuthUser | null;
  user?: User;
  onSubmitted?: (user: User) => void;
};

const ROLE_LABELS: Record<Role, string> = {
  super_admin: "Super admin",
  team_admin: "Team admin",
  user: "User",
  guest: "Guest",
};

function buildCreateRoleOptions(actor: AuthUser | null): Role[] {
  if (isSuperAdmin(actor)) return ["team_admin", "user", "guest"];
  if (isTeamAdmin(actor)) return ["user", "guest"];
  return [];
}

function buildEditRoleOptions(actor: AuthUser | null): Role[] {
  if (isSuperAdmin(actor)) return ["super_admin", "team_admin", "user", "guest"];
  if (isTeamAdmin(actor)) return ["user", "guest"];
  return [];
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function UserFormDialog({
  open,
  onOpenChange,
  mode,
  currentUser,
  user,
  onSubmitted,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {open ? (
          <UserFormBody
            mode={mode}
            currentUser={currentUser}
            user={user}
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
  currentUser: AuthUser | null;
  user?: User;
  onClose: () => void;
  onSubmitted?: (user: User) => void;
};

function UserFormBody({ mode, currentUser, user, onClose, onSubmitted }: BodyProps) {
  const isCreate = mode === "create";

  const initialEmail = isCreate ? "" : (user?.email ?? "");
  const initialPassword = isCreate ? generatePassword() : "";
  const roleOptionsAll = useMemo(
    () => (isCreate ? buildCreateRoleOptions(currentUser) : buildEditRoleOptions(currentUser)),
    [currentUser, isCreate],
  );
  const initialRole: Role = isCreate ? (roleOptionsAll[0] ?? "user") : (user?.role ?? "user");
  const initialTeamId: number | null = isCreate
    ? isSuperAdmin(currentUser)
      ? null
      : (currentUser?.team_id ?? null)
    : (user?.team_id ?? null);
  const initialTelegram = isCreate ? "" : (user?.telegram_id ?? "");

  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState(initialPassword);
  const [role, setRole] = useState<Role>(initialRole);
  const [teamId, setTeamId] = useState<number | null>(initialTeamId);
  const [telegramId, setTelegramId] = useState(initialTelegram);
  const [error, setError] = useState<string | null>(null);

  const teamsQuery = useTeamsQuery({ enabled: isSuperAdmin(currentUser) });

  const createMutation = useCreateUserMutation();
  const updateMutation = useUpdateUserMutation();
  const isSubmitting = createMutation.isPending || updateMutation.isPending;

  const showRoleSelect = isSuperAdmin(currentUser) || (isTeamAdmin(currentUser) && isCreate);
  const showTeamSelect = isSuperAdmin(currentUser);
  const roleOptions = roleOptionsAll;

  const isSelf = currentUser?.id === user?.id;
  const isEmailValid = isCreate ? EMAIL_RE.test(email.trim()) : email.trim().length > 0;
  const passwordRequired = isCreate;
  const isPasswordOk = passwordRequired ? password.length >= 6 : true;
  const isTeamSelected = showTeamSelect && isCreate ? teamId != null : true;
  const canSubmit = isEmailValid && isPasswordOk && isTeamSelected && !isSubmitting;

  function handleRegeneratePassword() {
    setPassword(generatePassword());
  }

  function buildCreatePayload(): CreateUserPayload {
    const payload: CreateUserPayload = {
      email: email.trim(),
      password,
      role,
    };
    if (isSuperAdmin(currentUser) && teamId != null) {
      payload.team_id = teamId;
    }
    if (telegramId.trim().length > 0) payload.telegram_id = telegramId.trim();
    return payload;
  }

  function buildUpdatePayload(): UpdateUserPayload {
    const payload: UpdateUserPayload = {};
    if (!user) return payload;

    if (email.trim() !== user.email) payload.email = email.trim();
    if (password.length > 0) payload.password = password;
    if (showRoleSelect && role !== user.role) payload.role = role;
    if (isSuperAdmin(currentUser) && teamId != null && teamId !== user.team_id) {
      payload.team_id = teamId;
    }
    const telegramTrimmed = telegramId.trim();
    const userTelegram = user.telegram_id ?? "";
    if (telegramTrimmed !== userTelegram) {
      payload.telegram_id = telegramTrimmed.length > 0 ? telegramTrimmed : null;
    }
    return payload;
  }

  function mapError(err: unknown): string {
    if (err instanceof ApiError) {
      if (err.status === 403) return "You don't have permission to perform this action";
      if (err.status === 409) return "A user with this email already exists";
      if (err.status === 400) return err.message || "Invalid data";
      return err.message || "Error";
    }
    if (err instanceof Error) return err.message;
    return "Error";
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setError(null);

    if (isCreate) {
      createMutation.mutate(buildCreatePayload(), {
        onSuccess: (created) => {
          onSubmitted?.(created);
          onClose();
        },
        onError: (err) => setError(mapError(err)),
      });
    } else if (user) {
      const payload = buildUpdatePayload();
      if (Object.keys(payload).length === 0) {
        onClose();
        return;
      }
      updateMutation.mutate(
        { id: user.id, payload },
        {
          onSuccess: (updated) => {
            onSubmitted?.(updated);
            onClose();
          },
          onError: (err) => setError(mapError(err)),
        },
      );
    }
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{isCreate ? "Add user" : "Edit user"}</DialogTitle>
      </DialogHeader>

      <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
        <LabeledInput
          label="Email"
          type="email"
          placeholder="username@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />

        <div className="flex flex-col">
          <div className="text-sm mb-2">Password</div>
          <div className="relative flex items-center">
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isCreate ? "" : "Leave empty to keep current"}
              className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 h-9 w-full min-w-0 rounded-md border bg-transparent px-3 pr-20 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] md:text-sm"
            />
            <div className="absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => password && void copyToClipboard(password)}
                className="h-7 w-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Copy password"
                disabled={!password}
              >
                <Copy className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleRegeneratePassword}
                className="h-7 w-7 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                aria-label="Generate password"
              >
                <RefreshCw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          {!isCreate ? (
            <div className="text-xs text-muted-foreground mt-1">Leave empty to keep current</div>
          ) : null}
        </div>

        {showRoleSelect && roleOptions.length > 0 ? (
          <div className="flex flex-col">
            <div className="text-sm mb-2">Role</div>
            <Select
              value={role}
              onValueChange={(value) => setRole(value as Role)}
              disabled={isSelf && !isSuperAdmin(currentUser)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Not selected" />
              </SelectTrigger>
              <SelectContent>
                {roleOptions.map((r) => (
                  <SelectItem key={r} value={r}>
                    {ROLE_LABELS[r]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}

        {showTeamSelect ? (
          <div className="flex flex-col">
            <div className="text-sm mb-2">Team</div>
            <Select
              value={teamId != null ? String(teamId) : undefined}
              onValueChange={(value) => setTeamId(Number(value))}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Not selected" />
              </SelectTrigger>
              <SelectContent>
                {(teamsQuery.data ?? []).map((team) => (
                  <SelectItem key={team.id} value={String(team.id)}>
                    {team.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        ) : null}

        <LabeledInput
          label="Telegram ID"
          placeholder="1233123"
          value={telegramId}
          onChange={(e) => setTelegramId(e.target.value)}
        />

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
            {isSubmitting ? "..." : "Save"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
}
