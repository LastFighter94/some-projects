import { cn } from "@/shared/lib/utils";

import type { MainDashboardPeriod } from "@/entities/dashboard/model/types";

type PeriodOption = {
  value: MainDashboardPeriod;
  label: string;
};

const OPTIONS: PeriodOption[] = [
  { value: "all_time", label: "All time" },
  { value: "last_24h", label: "Last 24 hours" },
];

type PeriodSwitcherProps = {
  value: MainDashboardPeriod;
  onChange: (period: MainDashboardPeriod) => void;
};

export function PeriodSwitcher({ value, onChange }: PeriodSwitcherProps) {
  return (
    <div className="inline-flex items-center rounded-md border border-border bg-muted p-0.5 gap-0.5">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={cn(
            "inline-flex h-7 items-center rounded px-3 text-sm transition-colors",
            value === opt.value
              ? "bg-background text-foreground font-medium shadow-sm"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
