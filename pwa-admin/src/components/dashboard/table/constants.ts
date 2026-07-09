import type { CampaignStatus } from "@/api/campaigns.ts";
import type { PwaStatus } from "@/api/pwas.ts";
import { CheckCircle2, type LucideIcon } from "lucide-react";

export const DASHBOARD_TABLE_STATUS_CONFIG: Record<
  PwaStatus | CampaignStatus,
  { label: string; className: string; icon: LucideIcon | null; badge: boolean }
> = {
  active: {
    label: "Активна",
    className: "border-success-border bg-status-green-bg text-status-green",
    icon: CheckCircle2,
    badge: true,
  },
  draft: {
    label: "Черновик",
    className: "border-primary bg-status-blue-bg text-primary",
    icon: null,
    badge: true,
  },
  disabled: {
    label: "Отключена",
    className: "border-rose-400 text-rose-500",
    icon: null,
    badge: true,
  },

  scheduled: {
    label: "Запланирована",
    className: "",
    icon: null,
    badge: false,
  },
  running: {
    label: "В процессе",
    className: "",
    icon: null,
    badge: false,
  },
  done: {
    label: "Окончена",
    className: "",
    icon: null,
    badge: false,
  },
  canceled: {
    label: "Отменена",
    className: "",
    icon: null,
    badge: false,
  },
};
