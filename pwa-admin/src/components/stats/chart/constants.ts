import type { SelectOption } from "@/lib/types/forms.ts";
import type { StatsChartPeriodConfigType } from "./types.ts";
import type { ChartConfig } from "@/components/ui/chart.tsx";
import { PeriodValue } from "@/lib/constants/period.ts";
import { COLORS } from "@/lib/theme/colors.ts";

export const STATS_CHART_PERIOD_CONFIG: StatsChartPeriodConfigType[] = [
  {
    value: PeriodValue.NONE,
    interval: "day",
    label: "",
    tickXParams: {
      weekday: "short",
    },
  },
  {
    value: PeriodValue.WEEK,
    interval: "day",
    label: "7д.",
    tickXParams: {
      weekday: "short",
    },
  },
  {
    value: PeriodValue.MONTH,
    interval: "day",
    label: "30д.",
    tickXParams: {
      month: "short",
      day: "numeric",
    },
  },
  {
    value: PeriodValue.TWO_MONTH,
    interval: "week",
    label: "2мес.",
    tickXParams: {
      month: "short",
      day: "numeric",
    },
  },
  {
    value: PeriodValue.YEAR,
    interval: "month",
    label: "1 год",
    tickXParams: {
      month: "short",
    },
  },
];

export const STATS_CHART_CONTAINER_CONFIG = {
  installs: {
    label: "Установки",
    color: COLORS.CHART_2,
  },
  transitions: {
    label: "Переходы",
    color: COLORS.CHART_1,
  },
} satisfies ChartConfig;

export const statsChartLegend = Object.values(STATS_CHART_CONTAINER_CONFIG);

export const STATS_CHART_STATUS_OPTIONS: SelectOption[] = [
  { value: "all", label: "Все статусы" },
  { value: "active", label: "Активна" },
  { value: "draft", label: "Копия" },
  { value: "disabled", label: "Не активна" },
];
