import { PasswordInput } from "@/components/ui/password-input";
import { routes } from "@/lib/constants/routes.ts";
import { Link } from "@tanstack/react-router";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field.tsx";
import { useLoginForm } from "@/hooks/use-login-form";

export function LoginPage() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    error,
    loading,
    handleSubmit,
  } = useLoginForm();

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <h2 className="leading-8 font-semibold text-2xl max-lg:text-[20px] tracking-normal text-center">
          Добро пожаловать
        </h2>
        <p className="text-sm text-muted-foreground leading-5 text-center">
          Войдите в ваш аккаунт PWA Constructor
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-md bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive">
          <CircleAlert className="size-4 shrink-0" />
          {error}
        </div>
      )}

      <Field>
        <FieldLabel className="transform-none" htmlFor="login-email">
          Email
        </FieldLabel>
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="admin@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </Field>

      <PasswordInput
        required
        id="login-password"
        label="Пароль"
        autoComplete="current-password"
        value={password}
        disabled={loading}
        rightContent={
          <Link
            to={routes.auth.forgotPassword}
            className="text-sm font-normal text-foreground"
          >
            Забыли пароль?
          </Link>
        }
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        className="w-full h-9 rounded-[10px] py-2 px-4 leading-5 text-sm text-primary-foreground font-medium tracking-normal"
        type="submit"
        disabled={loading}
      >
        {loading ? "Входим..." : "Войти"}
      </Button>
    </form>
  );
}
