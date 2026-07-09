import type { StatsGroupValue } from "@/api/stats/constants.ts";
import type { ApiRangeParams } from "@/lib/api/types.ts";

export type StatsChartInterval = "day" | "week" | "month";

/** Default range ≈ last 30 days */
export interface StatsChartParams extends ApiRangeParams {
  pwa_id?: string;
  country?: string;
  domain_id?: string;
  tag?: string;
  interval?: StatsChartInterval;
}

export interface StatsTimeseriesItem {
  clicks: number;

  /** ISO Date
   * @example 2026-05-25T00:00:00Z */
  day: string;

  installs: number;
  opens: number;
  push_subscriptions: number;
  unique_visitors: number;
  registrations: number;
  deposits: number;
}

export interface StatsTimeseriesResponse {
  points: StatsTimeseriesItem[];
  group_by: StatsChartInterval;
  interval: StatsChartInterval;
}

export interface StatsBreakdownParams extends Omit<
  StatsChartParams,
  "interval"
> {
  group_by?: StatsGroupValue;

  /** Максимум строк (по дефолту 100, максимум 500) */
  limit?: number;
}

export interface StatsBreakdownRow {
  id: number;

  /** Имя сущности (смотря по чему мы группируем) */
  name: string;

  clicks: number;
  installs: number;
  opens: number;
  unique_visitors: number;
  push_subscriptions: number;
  registrations: number;
  deposits: number;
}

export interface StatsBreakdownResponse extends Omit<
  ApiRangeParams,
  "interval"
> {
  group_by: StatsGroupValue;

  /** Каждая строка это одна сущность за весь период со всеми теми же колонками, что и в таблице по датам */
  rows: StatsBreakdownRow[];
}
