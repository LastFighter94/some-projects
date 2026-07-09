import { PasswordInput } from "@/components/ui/password-input";
import { useNavigate } from "@tanstack/react-router";
import { AppPage } from "@/components/layout/AppPage";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import * as React from "react";
import { Pencil } from "lucide-react";

// --- API stub (replace body with real call later) ---
async function updateUser(data: {
  email: string;
  password: string;
  role: string;
}): Promise<void> {
  await new Promise((r) => setTimeout(r, 600));
  console.log("updateUser", data);
}

const ROLE_OPTIONS = [
  { value: "user", label: "Пользователь" },
  { value: "user 1", label: "Пользователь 2" },
  { value: "user 2", label: "Пользователь 3" },
  { value: "user 3", label: "Пользователь 4" },
];

export function UserEditPage() {
  const navigate = useNavigate();

  // Pre-fill with existing user data (replace with real fetch later)
  const [email, setEmail] = React.useState("your@example.com");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState("user");
  const [loading, setLoading] = React.useState(false);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      await updateUser({ email, password, role });
      await navigate({ to: "/users" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppPage>
      <div className="flex items-center">
        <div
          role="heading"
          aria-level={1}
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Редактирование пользователя
        </div>
      </div>

      <div className="h-px w-full bg-border shadow-sm" />

      <div className="flex w-[600px] flex-col gap-4">
        <div className="rounded-xl border border-input bg-background p-5 shadow-sm flex flex-col gap-5">
          <h3 className="text-xl font-semibold text-foreground">
            Редактирование пользователя
          </h3>

          <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
            <Field>
              <FieldLabel className="transform-none" htmlFor="edit-email">
                Email
              </FieldLabel>
              <Input
                id="edit-email"
                type="email"
                autoComplete="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
            </Field>

            <PasswordInput
              id="edit-password"
              label="Пароль"
              autoComplete="new-password"
              placeholder="Новый пароль (оставьте пустым чтобы не менять)"
              value={password}
              disabled={loading}
              onChange={(e) => setPassword(e.target.value)}
            />

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-foreground">Роль</span>
              <Select value={role} onValueChange={setRole} disabled={loading}>
                <SelectTrigger variant="outlined" className="h-9 w-full">
                  <SelectValue placeholder="Пользователь" />
                </SelectTrigger>
                <SelectContent>
                  {ROLE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex flex-col gap-2">
              <Button
                className="w-full h-9 rounded-[10px] py-2 px-4 leading-5 text-sm text-primary-foreground font-medium tracking-normal"
                type="submit"
                disabled={loading}
              >
                <Pencil className="size-3.5" />
                {loading ? "Сохранение..." : "Сохранить"}
              </Button>

              <Button
                size="sm"
                variant="outline"
                className="font-normal"
                type="button"
                disabled={loading}
                onClick={() => navigate({ to: "/users" })}
              >
                Отмена
              </Button>
            </div>
          </form>
        </div>
      </div>
    </AppPage>
  );
}
