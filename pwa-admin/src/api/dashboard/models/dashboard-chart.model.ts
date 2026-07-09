import { createDashboardChartPointModel } from "./dashboard-chart-point.model.ts";
import type { DashboardTimeseriesResponse } from "../types.ts";

export const EMPTY_DASHBOARD_CHART: DashboardTimeseriesResponse = {
  points: [],
  group_by: "day",
  interval: "day",
};

export function createDashboardChartModel(
  data: DashboardTimeseriesResponse,
  tickXParams?: Intl.DateTimeFormatOptions,
) {
  return {
    points: data.points.map((item) =>
      createDashboardChartPointModel(item, tickXParams),
    ),
  };
}

export type DashboardChartModel = ReturnType<typeof createDashboardChartModel>;

export const EMPTY_DASHBOARD_CHART_MODEL = createDashboardChartModel(
  EMPTY_DASHBOARD_CHART,
);
