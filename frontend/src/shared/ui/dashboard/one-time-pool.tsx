import type { ComponentType } from "react";

import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";

import { fmtNumber } from "./tones";

export type OneTimePoolRow = {
  key: string;
  label: string;
  pending: number | null | undefined;
  deferred: number | null | undefined;
  icon?: ComponentType<{ className?: string }>;
};

type OneTimePoolProps = {
  rows: OneTimePoolRow[];
  isLoading?: boolean;
  /** Подвал — например, общий размер пула */
  footerLabel?: string;
  footerValue?: number | null | undefined;
  /** Если строк нет, показать это сообщение */
  emptyLabel?: string;
  className?: string;
};

type ChipTone = "amber" | "slate";

const CHIP_TONE_CLASSES: Record<ChipTone, string> = {
  amber: "bg-amber-500/10 text-amber-700 ring-1 ring-inset ring-amber-500/20",
  slate: "bg-slate-500/10 text-slate-600 ring-1 ring-inset ring-slate-500/20",
};

const CHIP_DOT_CLASSES: Record<ChipTone, string> = {
  amber: "bg-amber-500",
  slate: "bg-slate-400",
};

function Chip({
  tone,
  label,
  value,
  isLoading,
}: {
  tone: ChipTone;
  label: string;
  value: number | null | undefined;
  isLoading?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5",
        "text-[11px] font-medium leading-none",
        CHIP_TONE_CLASSES[tone],
      )}
      title={label}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", CHIP_DOT_CLASSES[tone])} />
      <span className="uppercase tracking-[0.06em] text-[10px] opacity-80">{label}</span>
      <span className="tabular-nums">{isLoading ? "—" : fmtNumber(value)}</span>
    </span>
  );
}

export function OneTimePool({
  rows,
  isLoading,
  footerLabel,
  footerValue,
  emptyLabel,
  className,
}: OneTimePoolProps) {
  const showEmpty = !isLoading && rows.length === 0;

  return (
    <Card
      className={cn(
        "bg-card border border-black/[0.06] py-0 gap-0",
        "shadow-[0_1px_0_0_rgba(15,23,42,0.02)] overflow-hidden",
        className,
      )}
    >
      {showEmpty ? (
        <div className="px-5 py-4">
          <Text size="sm" variant="muted">
            {emptyLabel ?? "Pool is empty"}
          </Text>
        </div>
      ) : (
        <ul className="flex flex-col">
          {rows.map((row, idx) => {
            const pending = numberOrZero(row.pending);
            const deferred = numberOrZero(row.deferred);

            return (
              <li
                key={row.key}
                className={cn(
                  "group flex items-center justify-between gap-3 px-5 py-3",
                  idx > 0 && "border-t border-black/[0.05]",
                  "hover:bg-muted/40 transition-colors",
                )}
              >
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
                  <div className="flex items-center gap-1.5 flex-wrap justify-end">
                    <Chip tone="amber" label="Pending" value={pending} />
                    <Chip tone="slate" label="Deferred" value={deferred} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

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

function numberOrZero(v: number | null | undefined): number {
  return typeof v === "number" && Number.isFinite(v) ? v : 0;
}
