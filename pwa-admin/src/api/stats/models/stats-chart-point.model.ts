import type { StatsTimeseriesItem } from "../types.ts";

export const EMPTY_STATS_CHART_POINT: StatsTimeseriesItem = {
  day: "",
  clicks: 0,
  installs: 0,
  opens: 0,
  unique_visitors: 0,
  push_subscriptions: 0,
  deposits: 0,
  registrations: 0,
};

export function createStatsChartPointModel(
  data: StatsTimeseriesItem,
  tickXParams?: Intl.DateTimeFormatOptions,
) {
  return {
    /** Подпись оси X
     * например "Пн", "15", "Jan". */
    date: (() => {
      try {
        return new Date(data.day).toLocaleDateString("en", tickXParams);
      } catch {
        return "";
      }
    })(),

    /** "Переходы" series value (blue). */
    transitions: data.clicks,

    /** "Установки" series value (purple). Omitted for single-series charts. */
    installs: data.installs,
  };
}

export type StatsChartPointModel = ReturnType<
  typeof createStatsChartPointModel
>;

export const EMPTY_STATS_CHART_POINT_MODEL = createStatsChartPointModel(
  EMPTY_STATS_CHART_POINT,
);
