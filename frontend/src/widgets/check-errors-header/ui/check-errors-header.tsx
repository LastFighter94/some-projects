import { useMemo } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { ERROR_TYPE_LABEL, ErrorTypeBadge, type ErrorType } from "@/entities/check-error";
import type { CheckErrorsSummaryDto } from "@/entities/check-error";
import { fmtShortEn } from "@/shared/lib/format/date";
import { Text } from "@/shared/ui/typography/text";
import { Button } from "@/shared/ui/kit/button/button";
import { cn } from "@/shared/lib/utils";

const TOP_TILES_LIMIT = 4;

function isErrorType(value: string): value is ErrorType {
  return value in ERROR_TYPE_LABEL;
}

type Props = {
  summary: CheckErrorsSummaryDto | undefined;
  isLoading: boolean;
};

export function CheckErrorsHeader({ summary, isLoading }: Props) {
  const navigate = useNavigate();

  const total = summary?.total_errors ?? null;

  const topTiles = useMemo(() => {
    if (!summary) return [];
    const entries = Object.entries(summary.by_error_type)
      .filter(([k, v]) => isErrorType(k) && typeof v === "number" && v > 0)
      .map(([k, v]) => ({ key: k as ErrorType, value: v as number }));
    entries.sort((a, b) => b.value - a.value);
    return entries.slice(0, TOP_TILES_LIMIT);
  }, [summary]);

  const periodLabel = summary?.period
    ? `${fmtShortEn(summary.period.from)} → ${fmtShortEn(summary.period.to)}`
    : null;

  return (
    <header className="flex flex-col gap-3">
      <div className="flex items-end justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 -ml-2 text-muted-foreground hover:text-foreground"
            aria-label="Back"
            onClick={() => navigate(-1)}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>

          <div className="flex flex-col gap-1">
            <Text size="xl" weight="semibold" className="leading-none tracking-tight">
              Check errors
            </Text>
            <Text size="sm" variant="secondary" className="leading-tight">
              Technical failures of external APIs, proxies, and parsing during checks.
            </Text>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end">
            <Text size="xs" variant="muted" className="leading-none uppercase tracking-[0.08em]">
              In window
            </Text>
            <span className="text-2xl font-semibold tabular-nums tracking-tight leading-none">
              {isLoading ? "—" : total != null ? new Intl.NumberFormat("en-US").format(total) : "—"}
            </span>
          </div>
          {periodLabel ? (
            <div className="hidden md:flex flex-col items-end">
              <Text size="xs" variant="muted" className="leading-none uppercase tracking-[0.08em]">
                Period
              </Text>
              <span className="text-xs font-medium tabular-nums text-foreground/80 mt-1">
                {periodLabel}
              </span>
            </div>
          ) : null}
        </div>
      </div>

      {topTiles.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          <Text size="xs" variant="muted" className="leading-none uppercase tracking-[0.08em]">
            Top issues
          </Text>
          <div className="flex flex-wrap gap-2">
            {topTiles.map((t) => (
              <div
                key={t.key}
                className={cn(
                  "inline-flex items-center gap-2 rounded-md border border-black/10 bg-card px-2 py-1",
                )}
              >
                <ErrorTypeBadge errorType={t.key} />
                <span className="text-xs font-semibold tabular-nums">{t.value}</span>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
