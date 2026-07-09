import {
  createStatsTableModel,
  type StatsTableModel,
} from "./models/stats-table.model.ts";
import {
  createStatsChartModel,
  type StatsChartModel,
} from "./models/stats-chart.model.ts";
import type {
  StatsBreakdownParams,
  StatsBreakdownResponse,
  StatsChartParams,
  StatsTimeseriesResponse,
} from "./types.ts";
import { apiRequest } from "@/lib/api/client.ts";
import { API } from "@/lib/api/config.ts";
import { useAuthStore } from "@/store/use-auth-store.ts";

/** Получить данные для графика статистики */
export function getStatsChart(params?: StatsChartParams, signal?: AbortSignal) {
  return apiRequest<StatsTimeseriesResponse>(API.statsTimeseries, {
    headers: useAuthStore.getState().getHeaders(),
    params,
    signal,
  });
}

/** Получить модель для построения графика */
export async function getStatsChartModel(
  params?: StatsChartParams,
  signal?: AbortSignal,
  tickXParams?: Intl.DateTimeFormatOptions,
): Promise<StatsChartModel> {
  const data = await getStatsChart(params, signal);

  return createStatsChartModel(data, tickXParams);
}

/** Таблица с группировкой по Домену/Тегу
 *
 * Когда в таблице выбрано «Группировать по: Домену» или «по Тегу», ось времени схлопывается — каждая строка это одна сущность за весь период со всеми теми же колонками, что и в таблице по датам. */
export function getStatsBreakdown(
  params: StatsBreakdownParams,
  signal?: AbortSignal,
): Promise<StatsBreakdownResponse> {
  return apiRequest<StatsBreakdownResponse>(API.statsBreakdown, {
    params,
    signal,
  });
}

export async function getStatsTableModel(
  params: StatsBreakdownParams,
  signal?: AbortSignal,
): Promise<StatsTableModel> {
  const data = await getStatsBreakdown(params, signal);

  return createStatsTableModel(data);
}
