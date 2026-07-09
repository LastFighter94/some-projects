import { useState, useEffect, useRef, type FormEvent } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button/button";
import { Eye, EyeOff } from "lucide-react";
import { LabeledInput } from "@/shared/ui/labeled-input/labeled-input";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useLoginMutation } from "@/features/auth";
import { useGoogleLoginMutation } from "@/features/auth/model/use-google-login.ts";
import { ApiError } from "@/shared/api/api-error";
import { getMe, writeToken } from "@/entities/auth";
import { applySession } from "@/features/auth/model/apply-session";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mapGoogleError(err: string): string {
  switch (err) {
    case "account_not_found":
      return "Аккаунт не найден. Обратитесь к администратору.";

    case "google_auth_not_enabled":
      return "Вход через Google не разрешён для этого аккаунта.";

    case "user_disabled":
      return "Аккаунт деактивирован.";

    case "team_disabled":
      return "Команда деактивирована.";

    case "google_error":
      return "Авторизация отменена.";

    case "not_configured":
      return "Google OAuth не настроен на сервере.";

    case "internal_error":
      return "Ошибка сервера. Попробуйте позже.";

    default:
      return "Ошибка авторизации через Google.";
  }
}

function mapLoginError(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.status === 400) return "Invalid request";
    if (err.status === 401) return "Invalid email or password";
    if (err.status === 403) return "Account is disabled";
    return err.message || "Sign-in failed";
  }
  if (err instanceof Error) return err.message;
  return "Sign-in failed";
}

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const [params] = useSearchParams();

  const callbackError = params.get("error");
  const token = params.get("token");
  const expiresAt = params.get("expires_at");

  const callbackHandled = useRef(false);

  useEffect(() => {
    if (!token || !expiresAt) return;
    if (callbackHandled.current) return;
    callbackHandled.current = true;

    async function handleCallback() {
      writeToken(token!);
      try {
        const user = await getMe();
        applySession(token!, user, expiresAt!);
        navigate("/dropcatch", { replace: true });
      } catch {
        callbackHandled.current = false;
        setError("Не удалось получить данные пользователя. Попробуйте снова.");
      }
    }

    void handleCallback();
  }, [token, expiresAt, navigate]);

  const displayError = error ?? (callbackError ? mapGoogleError(callbackError) : null);

  const loginMutation = useLoginMutation();
  const loginGoogleMutation = useGoogleLoginMutation();

  const trimmedEmail = email.trim();
  const isEmailValid = EMAIL_RE.test(trimmedEmail);
  const canSubmit = isEmailValid && password.length > 0 && !loginMutation.isPending;

  function handleClassicAuth(e: FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setError(null);

    loginMutation.mutate(
      { email: trimmedEmail, password },
      {
        onSuccess: () => {
          const next = params.get("next");
          navigate(next || "/dropcatch", { replace: true });
        },
        onError: (err) => {
          setError(mapLoginError(err));
        },
      },
    );
  }

  function handleGoogleAuth() {
    setError(null);

    loginGoogleMutation.mutate(undefined, {
      onError: (err) => {
        setError(mapLoginError(err));
      },
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6 py-6">
      <Card className="w-full max-w-[520px] rounded-xl shadow-md gap-3">
        <CardHeader className="px-0">
          <CardTitle className="text-xl">Sign in</CardTitle>
        </CardHeader>

        <CardContent>
          <form className="grid gap-4" onSubmit={handleClassicAuth} noValidate>
            <div className="grid gap-2">
              <LabeledInput
                label="Email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
              />
            </div>

            <div className="grid gap-2">
              <div className="relative">
                <LabeledInput
                  label="Password"
                  value={password}
                  autoComplete="current-password"
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  type={showPass ? "text" : "password"}
                />

                <button
                  type="button"
                  className="absolute right-2 top-11.5 -translate-y-1/2 h-8 w-8 inline-flex items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                  aria-label={showPass ? "Hide password" : "Show password"}
                  onClick={() => setShowPass((v) => !v)}
                >
                  {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {displayError ? (
              <div
                className="text-sm text-destructive bg-destructive/10 border border-destructive/30 rounded-md px-3 py-2"
                role="alert"
              >
                {displayError}
              </div>
            ) : null}

            <div className="flex justify-end gap-2">
              <Button type="button" className="h-9 px-6" onClick={handleGoogleAuth}>
                {loginGoogleMutation.isPending ? "..." : "Google auth"}
              </Button>

              <Button type="submit" className="h-9 px-6" disabled={!canSubmit}>
                {loginMutation.isPending ? "..." : "Sign in"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
