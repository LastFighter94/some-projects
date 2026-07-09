import type { DashboardStatsMetric } from "@/api/dashboard/types.ts";

export const EMPTY_DASHBOARD_STATS_METRIC: DashboardStatsMetric = {
  value: 0,
  prev: 0,
  delta_pct: null,
};
