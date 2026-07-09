import type { ComponentType } from "react";

import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";

import { fmtNumber } from "./tones";

type QueueRow = {
  key: string;
  label: string;
  value: number | null | undefined;
  icon?: ComponentType<{ className?: string }>;
};

type QueueMeterProps = {
  rows: QueueRow[];
  isLoading?: boolean;
  footerLabel?: string;
  footerValue?: number | null | undefined;
  className?: string;
};

const BAR_TONES = [
  "bg-sky-500/80",
  "bg-violet-500/80",
  "bg-emerald-500/80",
  "bg-amber-500/80",
  "bg-rose-500/80",
  "bg-cyan-500/80",
];

export function QueueMeter({
  rows,
  isLoading,
  footerLabel,
  footerValue,
  className,
}: QueueMeterProps) {
  const max = rows.reduce((acc, r) => {
    const v = typeof r.value === "number" && Number.isFinite(r.value) ? r.value : 0;
    return v > acc ? v : acc;
  }, 0);

  return (
    <Card
      className={cn(
        "bg-card border border-black/[0.06] py-0 gap-0",
        "shadow-[0_1px_0_0_rgba(15,23,42,0.02)] overflow-hidden",
        className,
      )}
    >
      <ul className="flex flex-col">
        {rows.map((row, idx) => {
          const numeric =
            typeof row.value === "number" && Number.isFinite(row.value) ? row.value : 0;
          const ratio = max > 0 ? Math.max(0.01, numeric / max) : 0;
          const widthPct = `${Math.round(ratio * 100)}%`;
          const barClass = BAR_TONES[idx % BAR_TONES.length];

          return (
            <li
              key={row.key}
              className={cn(
                "group flex flex-col gap-2 px-5 py-3.5",
                idx > 0 && "border-t border-black/[0.05]",
                "hover:bg-muted/40 transition-colors",
              )}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="flex items-center gap-2.5 min-w-0">
                  {row.icon ? (
                    <row.icon className="h-3.5 w-3.5 text-muted-foreground/70 shrink-0" />
                  ) : null}
                  <Text size="sm" className="truncate leading-none">
                    {row.label}
                  </Text>
                </span>

                {isLoading ? (
                  <Loader size={14} />
                ) : (
                  <span className="font-semibold tabular-nums tracking-tight text-foreground text-sm">
                    {fmtNumber(row.value)}
                  </span>
                )}
              </div>

              <div className="h-1.5 w-full rounded-full bg-muted/50 overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-500 ease-out",
                    barClass,
                    isLoading && "opacity-30",
                  )}
                  style={{ width: isLoading ? "0%" : widthPct }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      {footerLabel != null ? (
        <div
          className={cn(
            "flex items-center justify-between gap-4 px-5 py-3",
            "border-t border-black/[0.06] bg-muted/30",
          )}
        >
          <Text
            size="xs"
            variant="secondary"
            weight="medium"
            className="leading-none uppercase tracking-[0.08em]"
          >
            {footerLabel}
          </Text>
          {isLoading ? (
            <Loader size={14} />
          ) : (
            <span className="font-semibold tabular-nums tracking-tight text-foreground text-sm">
              {fmtNumber(footerValue)}
            </span>
          )}
        </div>
      ) : null}
    </Card>
  );
}
