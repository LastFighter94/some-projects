"use client";

import {
  getDashboardActivityChartModel,
  getDashboardChartModel,
  getDashboardStatsModel,
} from "@/api/dashboard";
import { EMPTY_DASHBOARD_ACTIVITY_CHART_MODEL } from "@/api/dashboard/models/dashboard-activity-chart.model.ts";
import type { DashboardActivityChartModel } from "@/api/dashboard/models/dashboard-activity-chart.model.ts";
import type { DashboardChartPointModel } from "@/api/dashboard/models/dashboard-chart-point.model.ts";
import { EMPTY_DASHBOARD_STATS_MODEL } from "@/api/dashboard/models/dashboard-stats.model.ts";
import type { DashboardStatsModel } from "@/api/dashboard/models/dashboard-stats.model.ts";
import type { DashboardChartPeriodConfigType } from "@/components/dashboard/chart/types.ts";
import type { ApiRangeParams } from "@/lib/api/types.ts";
import apiUtils from "@/lib/api/utils.ts";
import { PeriodValue } from "@/lib/constants/period.ts";
import { dateUtils } from "@/lib/utils/date.ts";
import { useEffect, useMemo, useState } from "react";
import { DASHBOARD_CHART_PERIOD_CONFIG } from "./constants.ts";

export interface UseDashboardChartProps {
  /** Заголовок графика */
  title?: string;

  /** Выбранный период для первой отрисовки */
  defaultPeriod?: PeriodValue;

  /** false - Переходы и установки (default)
   * true - Активность по PWA */
  isPwa?: boolean;
}

/** График с заголовком, фильтром по периоду и краткой легендой */
export function useDashboardChart({
  title,
  defaultPeriod = PeriodValue.WEEK,
  isPwa = false,
}: UseDashboardChartProps = {}) {
  const [stats, setStats] = useState<DashboardStatsModel>(
    EMPTY_DASHBOARD_STATS_MODEL,
  ); // Общая статистика за период
  const [period, setPeriod] = useState<PeriodValue>(defaultPeriod);

  /** Datasets keyed by period. Defaults to built-in sample data. */
  const [points, setPoints] = useState<DashboardChartPointModel[]>([]);

  /** Модель графика "Активность по PWA" */
  const [, setPwaChart] = useState<DashboardActivityChartModel>(
    EMPTY_DASHBOARD_ACTIVITY_CHART_MODEL,
  );

  const range = useMemo<ApiRangeParams>(
    () => dateUtils.getRange(period),
    [period],
  );

  const periodData = useMemo<DashboardChartPeriodConfigType>(() => {
    return DASHBOARD_CHART_PERIOD_CONFIG.find(
      (item) => item.value === period,
    ) as DashboardChartPeriodConfigType;
  }, [period]);

  const rangeLabel = useMemo<string>(
    () => dateUtils.getRangeLabel(range),
    [range],
  );

  /** Подготавливаем данные для построения графика, исходя из значений сервера */
  const rawMaxValue: number = points.reduce(
    (max, point) => Math.max(max, point.transitions, point.installs ?? 0),
    0,
  );
  const maxValue: number = Math.ceil(rawMaxValue / 50) * 50;
  const yTicks: number[] = Array.from(
    { length: 5 },
    (_, i) => (maxValue / 4) * i,
  );

  /** Процент поменялось количество переходов за выбранный период */
  const changePercent = isPwa ? stats.activityChange : stats.clicksChange;

  /** Подготавливаем данные направления, процентов и периода для футера */
  const isIncrease: boolean = changePercent !== null && changePercent > 0;
  const preparedPercent: string = changePercent
    ? `${changePercent}% ${periodData?.name}`
    : "";

  /** Получаем данные за определеный период для определенного типа графика
   * А также общую статистику */
  useEffect(() => {
    const controller = new AbortController();

    void apiUtils.call(
      async () => {
        const statsModel = await getDashboardStatsModel(
          range,
          controller.signal,
        );
        if (!controller.signal.aborted) setStats(statsModel);
      },
      {
        errorText: "Не удалось загрузить процент изменения за выбранный период",
      },
    );

    void apiUtils.call(
      async () => {
        if (isPwa) {
          const activityChartModel = await getDashboardActivityChartModel(
            range,
            controller.signal,
          );
          if (!controller.signal.aborted) setPwaChart(activityChartModel);
        } else {
          const chartModel = await getDashboardChartModel(
            {
              ...range,
              interval: periodData.interval,
            },
            controller.signal,
            periodData.tickXParams,
          );
          if (!controller.signal.aborted) setPoints(chartModel.points);
        }
      },
      {
        errorText: `Не удалось загрузить график "${title}"`,
      },
    );

    return () => controller.abort();
  }, [isPwa, range, periodData]);

  return {
    period,
    setPeriod,
    points,
    yTicks,
    maxValue,
    isIncrease,
    preparedPercent,
    rangeLabel,
  };
}
