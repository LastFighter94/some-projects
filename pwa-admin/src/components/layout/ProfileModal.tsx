import { PasswordInput } from "@/components/ui/password-input";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { LogOut, User } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

import { changePasswordApi } from "@/api/auth";
import { cn } from "@/lib/utils";
import { formatUserRole } from "@/lib/auth/format-user-role";
import { ApiException } from "@/lib/api/types";
import { ModalContent, ModalTitle, ModalTitleRow } from "@/components/ui/modal";
import { OUTLINE_BTN, PRIMARY_BTN } from "@/components/pwa/pwa-outline-btn";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useAuthStore } from "@/store/use-auth-store";

const THEMES = [
  { value: "light", label: "Светлая" },
  { value: "dark", label: "Тёмная" },
  { value: "system", label: "Системная" },
] as const;

const PASSWORD_INPUT_CLS = "rounded-md-8 border-border shadow-xs";

const EMPTY_PASSWORDS = {
  current: "",
  next: "",
  confirm: "",
};

export function ProfileModalContent() {
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const { theme, setTheme } = useTheme();
  const { user, loading: userLoading } = useCurrentUser();

  const [passwords, setPasswords] = useState(EMPTY_PASSWORDS);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [passwordLoading, setPasswordLoading] = useState(false);

  const displayName = user?.name ?? "—";
  const displayEmail = user?.email ?? "—";
  const displayRole = user?.role ? formatUserRole(user.role) : null;

  async function handleLogout() {
    await logout();
    navigate({ to: "/login" });
  }

  function resetPasswordForm() {
    setPasswords(EMPTY_PASSWORDS);
    setPasswordError(null);
  }

  function handlePasswordCancel() {
    resetPasswordForm();
  }

  async function handlePasswordSave() {
    const current = passwords.current.trim();
    const next = passwords.next.trim();
    const confirm = passwords.confirm.trim();

    if (!current) {
      setPasswordError("Укажите текущий пароль");
      return;
    }
    if (next.length < 8) {
      setPasswordError("Новый пароль должен быть не короче 8 символов");
      return;
    }
    if (next !== confirm) {
      setPasswordError("Пароли не совпадают");
      return;
    }

    setPasswordError(null);
    setPasswordLoading(true);
    try {
      await changePasswordApi({
        current_password: current,
        new_password: next,
      });
      toast.success("Пароль успешно изменён");
      resetPasswordForm();
    } catch (e) {
      const message =
        e instanceof ApiException
          ? e.error.message
          : "Не удалось сменить пароль";
      setPasswordError(message);
      toast.error(message);
    } finally {
      setPasswordLoading(false);
    }
  }

  return (
    <ModalContent className="max-w-[470px] bg-background">
      <ModalTitleRow>
        <ModalTitle>Профиль</ModalTitle>
      </ModalTitleRow>

      <div className="h-px bg-sidebar-border shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      <div className="flex items-center gap-2">
        <div
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px]"
          style={{
            background: "linear-gradient(180deg, #627EF0 0%, #7D98FF 100%)",
          }}
        >
          <User className="size-[15px] text-white" aria-hidden="true" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold leading-5 text-foreground">
            {userLoading ? "Загрузка…" : displayName}
            {displayRole ? (
              <>
                {" "}
                <span className="font-semibold text-primary">
                  ({displayRole})
                </span>
              </>
            ) : null}
          </p>
          <p className="truncate text-sm leading-5 text-muted-foreground">
            {userLoading ? "…" : displayEmail}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] border border-sidebar-border bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.1)] transition-colors hover:bg-muted"
          aria-label="Выйти"
        >
          <LogOut className="size-4 text-foreground" />
        </button>
      </div>

      <div className="h-px bg-sidebar-border shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      <div className="flex flex-col gap-4">
        <p className="text-sm font-medium text-foreground">Смена пароля</p>

        {passwordError ? (
          <p className="text-xs text-destructive">{passwordError}</p>
        ) : null}

        <PasswordInput
          id="profile-current-password"
          className={PASSWORD_INPUT_CLS}
          label="Текущий пароль"
          labelClassName="text-sm font-medium text-foreground"
          autoComplete="current-password"
          value={passwords.current}
          disabled={passwordLoading}
          onChange={(e) =>
            setPasswords((p) => ({ ...p, current: e.target.value }))
          }
        />

        <PasswordInput
          id="profile-new-password"
          className={PASSWORD_INPUT_CLS}
          label="Новый пароль"
          labelClassName="text-sm font-medium text-foreground"
          autoComplete="new-password"
          value={passwords.next}
          disabled={passwordLoading}
          onChange={(e) =>
            setPasswords((p) => ({ ...p, next: e.target.value }))
          }
        />

        <PasswordInput
          id="profile-confirm-password"
          className={PASSWORD_INPUT_CLS}
          label="Подтверждение пароля"
          labelClassName="text-sm font-medium text-foreground"
          autoComplete="new-password"
          value={passwords.confirm}
          disabled={passwordLoading}
          onChange={(e) =>
            setPasswords((p) => ({ ...p, confirm: e.target.value }))
          }
        />

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handlePasswordCancel}
            disabled={passwordLoading}
            className={cn(OUTLINE_BTN, "h-9 px-4 justify-center rounded-[8px]")}
          >
            Отмена
          </button>
          <button
            type="button"
            onClick={handlePasswordSave}
            disabled={passwordLoading}
            className={cn(
              PRIMARY_BTN,
              "h-9 flex-1 justify-center rounded-[8px]",
              passwordLoading && "cursor-wait opacity-70",
            )}
          >
            {passwordLoading ? "Сохранение…" : "Сохранить"}
          </button>
        </div>
      </div>

      <div className="h-px bg-sidebar-border shadow-[0_1px_3px_rgba(0,0,0,0.1)]" />

      <p className="text-sm font-medium text-foreground">Тема интерфейса</p>

      <div className="flex h-9 overflow-hidden rounded-[8px] border border-sidebar-border bg-background shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
        {THEMES.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setTheme(value)}
            className={cn(
              "flex flex-1 items-center justify-center text-sm font-medium transition-colors",
              theme === value
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-surface",
            )}
          >
            {label}
          </button>
        ))}
      </div>
    </ModalContent>
  );
}
