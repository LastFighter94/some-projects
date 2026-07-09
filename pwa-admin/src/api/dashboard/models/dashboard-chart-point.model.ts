import type { DashboardTimeseriesItem } from "../types.ts";

export const EMPTY_DASHBOARD_CHART_POINT: DashboardTimeseriesItem = {
  day: "",
  clicks: 0,
  installs: 0,
  opens: 0,
  unique_visitors: 0,
  push_subscriptions: 0,
};

export function createDashboardChartPointModel(
  data: DashboardTimeseriesItem,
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

export type DashboardChartPointModel = ReturnType<
  typeof createDashboardChartPointModel
>;

export const EMPTY_DASHBOARD_CHART_POINT_MODEL = createDashboardChartPointModel(
  EMPTY_DASHBOARD_CHART_POINT,
);
