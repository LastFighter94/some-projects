import type { DashboardChartInterval } from "@/api/dashboard/types.ts";
import { PeriodValue } from "@/lib/constants/period.ts";

export interface DashboardChartPeriodConfigType {
  value: PeriodValue;
  interval: DashboardChartInterval;
  label: string;
  name: string;
  tickXParams: Intl.DateTimeFormatOptions;
}
