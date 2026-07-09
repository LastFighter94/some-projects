import {
  createDashboardActivityChartModel,
  type DashboardActivityChartModel,
} from "@/api/dashboard/models/dashboard-activity-chart.model.ts";
import { createDashboardChartModel } from "@/api/dashboard/models/dashboard-chart.model.ts";
import type { DashboardChartModel } from "@/api/dashboard/models/dashboard-chart.model.ts";
import { createDashboardStatsModel } from "./models/dashboard-stats.model.ts";
import type {
  DashboardPwaActivityResponse,
  DashboardPwaActivityParams,
  DashboardStatsParams,
  DashboardStatsResponse,
  DashboardTimeseriesResponse,
  DashboardChartParams,
} from "./types.ts";
import { apiRequest } from "@/lib/api/client.ts";
import { API } from "@/lib/api/config.ts";
import { useAuthStore } from "@/store/use-auth-store.ts";

/** Получить основные данные для карточек дашборда */
export function getDashboardStats(
  params?: DashboardStatsParams,
  signal?: AbortSignal,
) {
  return apiRequest<DashboardStatsResponse>(API.dashboardStats, {
    headers: useAuthStore.getState().getHeaders(),
    params,
    signal,
  });
}

/** Получить модель для карточек */
export async function getDashboardStatsModel(
  params?: DashboardStatsParams,
  signal?: AbortSignal,
) {
  const data = await getDashboardStats(params, signal);

  return createDashboardStatsModel(data);
}

/** Получить данные для графика переходов и установок */
export function getDashboardCharts(
  params?: DashboardChartParams,
  signal?: AbortSignal,
) {
  return apiRequest<DashboardTimeseriesResponse>(API.dashboardTimeseries, {
    headers: useAuthStore.getState().getHeaders(),
    params,
    signal,
  });
}

/** Получить модель для построения графика */
export async function getDashboardChartModel(
  params?: DashboardChartParams,
  signal?: AbortSignal,
  tickXParams?: Intl.DateTimeFormatOptions,
): Promise<DashboardChartModel> {
  const data = await getDashboardCharts(params, signal);

  return createDashboardChartModel(data, tickXParams);
}

/** Получить активности PWA */
export const getDashboardPwaActivity = (
  params?: DashboardPwaActivityParams,
  signal?: AbortSignal,
) => {
  return apiRequest<DashboardPwaActivityResponse>(API.dashboardPwaActivity, {
    headers: useAuthStore.getState().getHeaders(),
    params,
    signal,
  });
};

/** Получить модель для построения графика активности по PWA */
export async function getDashboardActivityChartModel(
  params?: DashboardPwaActivityParams,
  signal?: AbortSignal,
): Promise<DashboardActivityChartModel> {
  const data = await getDashboardPwaActivity(params, signal);

  return createDashboardActivityChartModel(data);
}
