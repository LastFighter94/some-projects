import { SegmentedControl } from "@/components/ui/segmented-control";
import { PeriodValue } from "@/lib/constants/period.ts";
import { chartPeriodOptions } from "./constants.ts";

type Props = {
  value: PeriodValue;
  onChange: (value: PeriodValue) => void;
  fullWidth?: boolean;
};

export function ChartPeriodSelector({ value, onChange, fullWidth }: Props) {
  return (
    <SegmentedControl<PeriodValue>
      value={value}
      onChange={onChange}
      options={chartPeriodOptions}
      fullWidth={fullWidth}
    />
  );
}
