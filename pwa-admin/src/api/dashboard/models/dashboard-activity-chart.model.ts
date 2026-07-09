import type { DashboardPwaActivityResponse } from "../types.ts";

export const EMPTY_DASHBOARD_ACTIVITY_CHART: DashboardPwaActivityResponse = {
  activity: [],
};

export function createDashboardActivityChartModel(
  data: DashboardPwaActivityResponse,
) {
  return {
    points: data.activity.map((item) => ({
      /** Подпись оси X
       * например "Пн", "15", "Jan". */
      date: item.pwa_name,

      /** Вся активность вместе (голубым цветом) */
      transitions: item.clicks + item.installs,
    })),
  };
}

export type DashboardActivityChartModel = ReturnType<
  typeof createDashboardActivityChartModel
>;

export const EMPTY_DASHBOARD_ACTIVITY_CHART_MODEL =
  createDashboardActivityChartModel(EMPTY_DASHBOARD_ACTIVITY_CHART);
