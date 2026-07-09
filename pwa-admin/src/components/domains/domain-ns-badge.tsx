import type { DomainStatus } from "@/api/domains";

export function DomainNsBadge({ status }: { status: DomainStatus }) {
  if (status === "active") {
    return (
      <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-600 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400">
        Подключен
      </span>
    );
  }
  if (status === "pending_ns") {
    return (
      <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-600 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-400">
        Ожидает NS
      </span>
    );
  }
  if (status === "error") {
    return (
      <span className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-2.5 py-0.5 text-xs font-medium text-rose-500 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-400">
        Ошибка
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
      Отключен
    </span>
  );
}
