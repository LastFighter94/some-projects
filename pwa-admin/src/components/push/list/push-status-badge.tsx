import type { CampaignStatus } from "@/api/campaigns";
import type { PushStatus } from "@/lib/push-data";

type BadgeStatus = CampaignStatus | PushStatus;

const CONFIG: Record<BadgeStatus, { label: string; className: string }> = {
  draft: {
    label: "Черновик",
    className:
      "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-400",
  },
  scheduled: {
    label: "Запланирована",
    className:
      "border-amber-200 bg-amber-50 text-amber-600 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-400",
  },
  running: {
    label: "Запущена",
    className:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-400",
  },
  done: {
    label: "Завершена",
    className:
      "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-400",
  },
  canceled: {
    label: "Отменена",
    className:
      "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-400",
  },
  planned: {
    label: "Запланирована",
    className:
      "border-amber-200 bg-amber-50 text-amber-600 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-400",
  },
  sent: {
    label: "Отправлена",
    className:
      "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-400",
  },
};

export function PushStatusBadge({ status }: { status: BadgeStatus }) {
  const { label, className } = CONFIG[status];
  return (
    <span
      className={`inline-flex items-center rounded-lg border px-2 py-0.5 text-xs font-medium ${className}`}
    >
      {label}
    </span>
  );
}
