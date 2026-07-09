import * as React from "react";

import { cn } from "@/shared/lib/utils";

type Props = {
  label: React.ReactNode;
  value: React.ReactNode;
  sub?: React.ReactNode;
  size?: "lg" | "sm";
  bar?: number;
  barThresholds?: { warn: number; good: number };
  className?: string;
  title?: string;
};

function isEmpty(value: React.ReactNode): boolean {
  if (value == null) return true;
  if (typeof value === "string") return value.trim() === "" || value === "—";
  return false;
}

export function Stat({
  label,
  value,
  sub,
  size = "lg",
  bar,
  barThresholds = { warn: 40, good: 70 },
  className,
  title,
}: Props) {
  const empty = isEmpty(value);
  const display = empty ? "—" : value;

  const valueSizeClass = size === "lg" ? "text-2xl font-semibold" : "text-base font-medium";
  const labelSizeClass = size === "lg" ? "text-[11px]" : "text-[10px]";

  const clampedBar =
    typeof bar === "number" && Number.isFinite(bar) ? Math.max(0, Math.min(100, bar)) : null;

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-1 rounded-md border bg-card px-3 py-2",
        size === "lg" ? "py-2.5" : "py-1.5",
        className,
      )}
      title={title}
    >
      <span
        className={cn("font-medium uppercase tracking-wide text-muted-foreground", labelSizeClass)}
      >
        {label}
      </span>
      <span
        className={cn(
          "leading-tight tabular-nums",
          empty ? "text-muted-foreground" : "text-foreground",
          valueSizeClass,
        )}
      >
        {display}
      </span>

      {clampedBar !== null && !empty ? (
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full rounded-full transition-all",
              clampedBar >= barThresholds.good
                ? "bg-emerald-500"
                : clampedBar >= barThresholds.warn
                  ? "bg-amber-500"
                  : "bg-rose-500",
            )}
            style={{ width: `${clampedBar}%` }}
          />
        </div>
      ) : null}

      {sub ? (
        <span
          className="truncate text-xs text-muted-foreground"
          title={typeof sub === "string" ? sub : undefined}
        >
          {sub}
        </span>
      ) : null}
    </div>
  );
}
