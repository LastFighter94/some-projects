import { Link, useNavigate } from "@tanstack/react-router";
import { Plus, Pause, Play, Pencil, Trash2 } from "lucide-react";
import { AppPage } from "@/components/layout/AppPage";
import { Button } from "@/components/ui/button";
import * as React from "react";

type User = {
  id: number;
  email: string;
  paused: boolean;
};

const INITIAL_USERS: User[] = [
  { id: 1, email: "your@example.com", paused: false },
  { id: 2, email: "your@example.com", paused: false },
  { id: 3, email: "your@example.com", paused: false },
  { id: 4, email: "your@example.com", paused: false },
];

export function UsersPage() {
  const [users, setUsers] = React.useState<User[]>(INITIAL_USERS);
  const navigate = useNavigate();

  function handleDelete(id: number) {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  }

  function handlePause(id: number) {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, paused: !u.paused } : u)),
    );
  }

  function handleAdd() {
    setUsers((prev) => [
      ...prev,
      { id: Date.now(), email: "your@example.com", paused: false },
    ]);
  }

  return (
    <AppPage>
      <div className="flex items-center justify-between">
        <div
          role="heading"
          aria-level={1}
          className="text-2xl font-semibold tracking-tight text-foreground"
        >
          Пользователи
        </div>
        <Link
          to="/users/create"
          className="inline-flex h-8 items-center gap-2 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
        >
          Добавить пользователя
          <Plus className="size-3.5" />
        </Link>
      </div>

      <div className="h-px w-full bg-border shadow-sm" />

      <div className="flex w-[600px] flex-col gap-4">
        <div className="rounded-xl border border-input bg-background p-5 shadow-sm flex flex-col gap-5">
          <h3 className="text-xl font-semibold text-foreground">
            Пользователи
          </h3>

          <div className="flex flex-col gap-3">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-2 rounded-lg border border-input px-3 py-2"
              >
                <span className="flex-1 text-sm text-muted-foreground">
                  {user.email}
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handlePause(user.id)}
                    title={user.paused ? "Возобновить" : "Пауза"}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {user.paused ? (
                      <Play className="size-4" />
                    ) : (
                      <Pause className="size-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate({ to: "/users/edit" })}
                    title="Редактировать"
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Pencil className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(user.id)}
                    title="Удалить"
                    className="text-destructive transition-colors hover:text-destructive/70"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <Button
            className="w-full h-9 rounded-[10px] py-2 px-4 leading-5 text-sm text-primary-foreground font-medium tracking-normal"
            type="button"
            onClick={handleAdd}
          >
            <Plus className="size-3.5" />
            Добавить
          </Button>
        </div>
      </div>
    </AppPage>
  );
}
