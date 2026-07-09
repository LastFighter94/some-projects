import type { DashboardChartPeriodConfigType } from "./types.ts";
import type { ChartConfig } from "@/components/ui/chart.tsx";
import { PeriodValue } from "@/lib/constants/period.ts";
import { COLORS } from "@/lib/theme/colors.ts";

export const DASHBOARD_CHART_PERIOD_CONFIG: DashboardChartPeriodConfigType[] = [
  {
    value: PeriodValue.WEEK,
    interval: "day",
    label: "7д.",
    name: "к прошлой неделе",
    tickXParams: {
      weekday: "short",
    },
  },
  {
    value: PeriodValue.MONTH,
    interval: "day",
    label: "30д.",
    name: "к прошлому месяцу",
    tickXParams: {
      month: "short",
      day: "numeric",
    },
  },
  {
    value: PeriodValue.TWO_MONTH,
    interval: "week",
    label: "2мес.",
    name: "к прошлым 2-ум месяцам",
    tickXParams: {
      month: "short",
      day: "numeric",
    },
  },
  {
    value: PeriodValue.YEAR,
    interval: "month",
    label: "1 год",
    name: "к прошлому году",
    tickXParams: {
      month: "short",
    },
  },
];

export const DASHBOARD_CHART_CONTAINER_CONFIG = {
  installs: {
    label: "Установки",
    color: COLORS.CHART_2,
  },
  transitions: {
    label: "Переходы",
    color: COLORS.CHART_1,
  },
} satisfies ChartConfig;

export const dashboardChartLegend = Object.values(
  DASHBOARD_CHART_CONTAINER_CONFIG,
);
