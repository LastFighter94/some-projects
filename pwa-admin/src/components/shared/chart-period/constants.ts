import type { SegmentedOption } from "@/components/ui/segmented-control/types.ts";
import { PeriodValue } from "@/lib/constants/period.ts";

export const chartPeriodOptions: SegmentedOption<PeriodValue>[] = [
  { value: PeriodValue.WEEK, label: "7д." },
  { value: PeriodValue.MONTH, label: "30д." },
  { value: PeriodValue.TWO_MONTH, label: "2мес." },
  { value: PeriodValue.YEAR, label: "1 год" },
];
