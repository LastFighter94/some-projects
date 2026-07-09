import type {
  StatsChartInterval,
  StatsChartParams,
} from "@/api/stats/types.ts";
import { PeriodValue } from "@/lib/constants/period.ts";

export interface StatsChartPeriodConfigType {
  value: PeriodValue;
  interval: StatsChartInterval;
  label: string;
  tickXParams: Intl.DateTimeFormatOptions;
}

export type StatsChartFilters = Pick<
  StatsChartParams,
  "pwa_id" | "domain_id" | "tag" | "from" | "to"
>;
