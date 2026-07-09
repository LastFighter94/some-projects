import type { ApiRangeParams } from "@/lib/api/types.ts";

export type DashboardChartInterval = "day" | "week" | "month";

/** Default range ≈ last 30 days */
export interface DashboardStatsParams extends ApiRangeParams {
  pwa_id?: string;
  country?: string;
  domain_id?: string;
  tag?: string;
}

/** Default range ≈ last 30 days */
export interface DashboardChartParams extends DashboardStatsParams {
  interval?: DashboardChartInterval;
}

export interface DashboardStatsMetric {
  value: number;
  prev: number;

  /** Разница
   * null - если пока нет данных */
  delta_pct: number | null;
}

/** Общая статистика дашборда для карточек */
export interface DashboardStatsResponse {
  range: {
    /** ISO Date
     * @example 2026-05-25 */
    from: string;

    /** ISO Date
     * @example 2026-05-25 */
    to: string;

    days: number;
  };

  clicks: DashboardStatsMetric;
  installs: DashboardStatsMetric;

  /** Количество отправленных PUSH */
  push_sent: DashboardStatsMetric;

  /** Количество активных PWA */
  active_pwas: {
    active: number;
    total: number;
  };
}

export interface DashboardTimeseriesItem {
  clicks: number;

  /** ISO Date
   * @example 2026-05-25T00:00:00Z */
  day: string;

  installs: number;
  opens: number;
  push_subscriptions: number;
  unique_visitors: number;
}

export interface DashboardTimeseriesResponse {
  points: DashboardTimeseriesItem[];
  group_by: DashboardChartInterval;
  interval: DashboardChartInterval;
}

export interface DashboardPwaActivityParams extends DashboardStatsParams {
  limit?: number;
}

export interface DashboardPwaActivityItem {
  clicks: number;
  installs: number;
  pwa_id: number;
  pwa_name: string;
}

export interface DashboardPwaActivityResponse {
  activity: DashboardPwaActivityItem[];
}
