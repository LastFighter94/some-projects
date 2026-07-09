import type { TableRowType } from "@/components/ui/table/types.ts";
import { dateUtils } from "@/lib/utils/date.ts";
import { numberUtils } from "@/lib/utils/number.ts";
import { createStatsChartPointModel } from "./stats-chart-point.model.ts";
import type { StatsTimeseriesItem, StatsTimeseriesResponse } from "../types.ts";

export const EMPTY_STATS_CHART: StatsTimeseriesResponse = {
  points: [],
  group_by: "day",
  interval: "day",
};

function buildTableRows(
  points: StatsTimeseriesItem[] | null | undefined,
): TableRowType[] {
  const safePoints = Array.isArray(points) ? points : [];
  return [...safePoints]
    .sort((a, b) => a.day.localeCompare(b.day))
    .map((point) => {
      const day = point.day;
      const installs = point.installs;
      const unique = point.unique_visitors;
      const opens = point.opens;
      const pushSubs = point.push_subscriptions;

      return {
        id: day,
        cells: [
          dateUtils.ruFormat(day),
          point.clicks,
          unique,
          installs,
          opens,
          pushSubs,
          point.registrations,
          point.deposits,
          numberUtils.formatCrPercent(installs, unique),
          numberUtils.formatCrPercent(pushSubs, unique),
          numberUtils.formatCrPercent(pushSubs, installs),
        ],
      };
    });
}

export function createStatsChartModel(
  data: StatsTimeseriesResponse,
  tickXParams?: Intl.DateTimeFormatOptions,
) {
  const points = data.points.map((item) =>
    createStatsChartPointModel(item, tickXParams),
  );

  /** Подготавливаем данные для построения графика, исходя из полученных точек */
  const rawMaxValue: number = points.reduce(
    (max, point) => Math.max(max, point.transitions, point.installs ?? 0),
    0,
  );
  const maxValue: number = Math.max(50, Math.ceil(rawMaxValue / 50) * 50);
  const yTicks = Array.from({ length: 5 }, (_, i) => (maxValue / 4) * i);

  return {
    points,
    maxValue,
    yTicks,
    rows: buildTableRows(data.points),
  };
}

export type StatsChartModel = ReturnType<typeof createStatsChartModel>;

export const EMPTY_STATS_CHART_MODEL = createStatsChartModel(EMPTY_STATS_CHART);
