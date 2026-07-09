import { useState, type FormEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button/button";
import { LabeledInput } from "@/shared/ui/labeled-input/labeled-input";
import { Text } from "@/shared/ui/typography/text";
import { isGuest, type Role, useCurrentUser } from "@/entities/auth";
import { useUpdateMeMutation } from "@/features/profile/model/queries";
import { ApiError } from "@/shared/api/api-error";
import type { MePatch } from "@/entities/auth";

const ROLE_LABEL: Record<Role, string> = {
  super_admin: "Super admin",
  team_admin: "Team admin",
  user: "User",
  guest: "Guest",
};

export default function ProfilePage() {
  const user = useCurrentUser();

  if (!user) return null;

  return <ProfileForm key={user.id} />;
}

function ProfileForm() {
  const user = useCurrentUser();
  const updateMe = useUpdateMeMutation();
  const guestMode = isGuest(user);

  const [telegramId, setTelegramId] = useState(user?.telegram_id ?? "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function mapError(err: unknown): string {
    if (err instanceof ApiError) {
      if (err.status === 403) return "You don't have access to this action";
      return err.message || "Unknown error";
    }
    if (err instanceof Error) return err.message;
    return "Unknown error";
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;

    const payload: MePatch = {};
    const trimmedTg = telegramId.trim();
    const userTg = user.telegram_id ?? "";
    if (trimmedTg !== userTg) {
      payload.telegram_id = trimmedTg.length > 0 ? trimmedTg : null;
    }
    if (newPassword.length > 0) {
      payload.password = newPassword;
    }

    if (Object.keys(payload).length === 0) {
      setError("No changes");
      return;
    }

    setError(null);
    updateMe.mutate(payload, {
      onSuccess: () => {
        setOldPassword("");
        setNewPassword("");
      },
      onError: (err) => setError(mapError(err)),
    });
  }

  if (!user) return null;
  return (
    <div className="grid h-full min-h-0 grid-rows-[auto_1fr] gap-y-[10px]">
      <div className="flex justify-between items-center">
        <Text size="xl" weight="semibold">
          My profile
        </Text>
      </div>

      <div className="overflow-auto">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-base px-0">Account</CardTitle>
          </CardHeader>

          <CardContent>
            <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
              <LabeledInput label="Email" value={user.email} readOnly disabled />

              <LabeledInput
                label="Role"
                value={ROLE_LABEL[user.role] ?? user.role}
                readOnly
                disabled
              />

              <LabeledInput
                label="Telegram ID"
                value={telegramId}
                onChange={(e) => setTelegramId(e.target.value)}
                placeholder="Telegram ID"
                disabled={guestMode}
              />

              {!guestMode ? (
                <>
                  <div className="border-t pt-4">
                    <div className="text-xs text-muted-foreground mb-3">— Change password —</div>

                    <div className="grid gap-4">
                      <div className="grid gap-2">
                        <div className="relative">
                          <LabeledInput
                            label="Current password"
                            value={oldPassword}
                            onChange={(e) => setOldPassword(e.target.value)}
                            type={showOld ? "text" : "password"}
                            autoComplete="current-password"
                          />
                          <button
                            type="button"
                            className="absolute right-2 top-11.5 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                            aria-label={showOld ? "Hide password" : "Show password"}
                            onClick={() => setShowOld((v) => !v)}
                          >
                            {showOld ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      <div className="grid gap-2">
                        <div className="relative">
                          <LabeledInput
                            label="New password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            type={showNew ? "text" : "password"}
                            autoComplete="new-password"
                          />
                          <button
                            type="button"
                            className="absolute right-2 top-11.5 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                            aria-label={showNew ? "Hide password" : "Show password"}
                            onClick={() => setShowNew((v) => !v)}
                          >
                            {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : null}

              {error ? (
                <div
                  className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2"
                  role="alert"
                >
                  {error}
                </div>
              ) : null}

              <div className="flex justify-end">
                <Button type="submit" disabled={updateMe.isPending}>
                  {updateMe.isPending ? "..." : "Save"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
