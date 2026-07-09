import { EMPTY_DASHBOARD_STATS_METRIC } from "@/api/dashboard/constants.ts";
import type { DashboardStatCardType } from "@/components/dashboard/cards/types.ts";
import type { DashboardStatsResponse } from "../types.ts";

export const EMPTY_DASHBOARD_STATS_RESPONSE: DashboardStatsResponse = {
  range: {
    from: "",
    to: "",
    days: 0,
  },
  clicks: { ...EMPTY_DASHBOARD_STATS_METRIC },
  installs: { ...EMPTY_DASHBOARD_STATS_METRIC },
  push_sent: { ...EMPTY_DASHBOARD_STATS_METRIC },
  active_pwas: {
    active: 0,
    total: 0,
  },
};

function createChange(
  delta_pct: number | null,
): undefined | DashboardStatCardType["change"] {
  /** Не возвращаем никаких данных при отстутсвии изменений */
  if (delta_pct === null || delta_pct === 0) return;

  return {
    type: delta_pct > 0 ? "increase" : "decrease",
    percentage: delta_pct,
  } as const;
}

export function createDashboardStatsModel(data: DashboardStatsResponse) {
  return {
    clicksChange: data.clicks.delta_pct,
    activityChange: data.push_sent.delta_pct,
    cards: [
      {
        id: "clicks",
        title: "Переходы",
        value: data.clicks.value,
        period: data.range.days,
        change: createChange(data.clicks.delta_pct),
      },
      {
        id: "installs",
        title: "Установки",
        value: data.installs.value,
        period: data.range.days,
        change: createChange(data.installs.delta_pct),
      },
      {
        id: "active-pwas",
        title: "Активных PWA",
        value: data.active_pwas.active,
        period: data.range.days,
        progress: {
          current: data.active_pwas.active,
          total: data.active_pwas.total,
        },
      },
      {
        id: "push-sent",
        title: "Push отправлено",
        value: data.push_sent.value,
        period: data.range.days,
        change: createChange(data.push_sent.delta_pct),
      },
    ],
  };
}

export type DashboardStatsModel = ReturnType<typeof createDashboardStatsModel>;

export const EMPTY_DASHBOARD_STATS_MODEL = createDashboardStatsModel(
  EMPTY_DASHBOARD_STATS_RESPONSE,
);
