import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

import { getDashboardErrors } from "@/entities/dashboard/model/api";
import type {
  DashboardErrorGroupDto,
  DashboardErrorsDto,
  MainDashboardPeriod,
} from "@/entities/dashboard/model/types";
import { useMainDashboardStore } from "@/entities/dashboard/model/main-dashboard.store";
import {
  ERROR_TYPE_LABEL,
  ERROR_TYPE_TONE,
  type ErrorType,
  type ErrorTypeTone,
} from "@/entities/check-error";
import { fmtRelative } from "@/shared/lib/format/date";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Skeleton } from "@/shared/ui/kit/skeleton";
import { Text } from "@/shared/ui/typography/text";
import { fmtNumber } from "@/shared/ui/dashboard";

// ─── Config ───────────────────────────────────────────────────────────────────

const POLLING_MS = 60_000;
const MAX_BACKOFF_MS = 10 * 60_000;

async function fetchErrors(period: MainDashboardPeriod): Promise<DashboardErrorsDto> {
  return getDashboardErrors(period);
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const SERVICE_LABEL: Record<string, string> = {
  ahrefs: "Ahrefs",
  whoxy: "Whoxy",
  whoisxmlapi: "WhoisXMLAPI",
  nameservers: "Nameservers",
  wayback: "Wayback",
  spam_blacklist: "Spam Blacklist",
};

const TONE_BAR_CLASS: Record<ErrorTypeTone, string> = {
  red: "bg-red-500/80",
  orange: "bg-orange-500/80",
  amber: "bg-amber-500/80",
  violet: "bg-violet-500/80",
  slate: "bg-slate-400/70",
};

function isErrorType(v: string): v is ErrorType {
  return v in ERROR_TYPE_LABEL;
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function LoadingState() {
  return (
    <div className="flex flex-col">
      <div className="flex items-baseline gap-3 px-5 pt-5 pb-3">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-4 w-32" />
      </div>
      <div className="px-5 pb-3 flex flex-wrap gap-2">
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-5 w-28" />
        <Skeleton className="h-5 w-20" />
      </div>
      <div className="border-t px-5 py-3 space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
        <Skeleton className="h-4 w-4/6" />
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
        <CheckCircle2 className="h-5 w-5" />
      </span>
      <Text size="sm" weight="medium" className="leading-tight">
        No service errors for this period
      </Text>
      <Text size="xs" variant="muted" className="leading-tight">
        All external APIs are working correctly.
      </Text>
    </div>
  );
}

function GroupRow({ group, isLast }: { group: DashboardErrorGroupDto; isLast: boolean }) {
  const service = SERVICE_LABEL[group.service] ?? group.service;
  const errType = ERROR_TYPE_LABEL[group.error_type as ErrorType] ?? group.error_type;
  return (
    <li
      className={cn(
        "flex items-center gap-3 px-5 py-2.5 hover:bg-muted/30 transition-colors",
        !isLast && "border-b border-black/[0.05]",
      )}
    >
      <span className="text-sm text-muted-foreground min-w-[7rem] shrink-0">{service}</span>
      <span className="text-xs bg-muted rounded px-1.5 py-0.5 text-muted-foreground whitespace-nowrap">
        {errType}
      </span>
      <span className="flex-1" />
      <span className="text-sm font-semibold tabular-nums text-foreground">
        {fmtNumber(group.count)}
      </span>
      <span
        className="text-xs text-muted-foreground whitespace-nowrap min-w-[6rem] text-right"
        title={group.last_error_at}
      >
        {fmtRelative(group.last_error_at)}
      </span>
    </li>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export function CheckErrorsCard() {
  const period = useMainDashboardStore((s) => s.period);

  const [data, setData] = useState<DashboardErrorsDto | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    async function load(showLoader: boolean, delay: number) {
      if (showLoader) setIsLoading(true);
      setError(null);
      let nextDelay = POLLING_MS;
      try {
        const payload = await fetchErrors(period);
        if (!cancelled) setData(payload);
      } catch (e) {
        if (!cancelled) setError(getErrorMessage(e));
        nextDelay = Math.min(delay * 2, MAX_BACKOFF_MS);
      } finally {
        if (!cancelled && showLoader) setIsLoading(false);
        if (!cancelled) {
          timer = setTimeout(() => void load(false, nextDelay), nextDelay);
        }
      }
    }

    void load(true, POLLING_MS);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [period]);

  const totalErrors = useMemo(
    () => (data?.groups ?? []).reduce((acc, g) => acc + g.count, 0),
    [data],
  );

  const topGroups = useMemo(
    () => [...(data?.groups ?? [])].sort((a, b) => b.count - a.count).slice(0, 3),
    [data],
  );
  const barMax = topGroups[0]?.count ?? 0;

  const periodLabel = period === "all_time" ? "All time" : "Last 24h";

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Text size="md" weight="semibold" className="leading-none tracking-tight">
          Errors
        </Text>
        <Text size="xs" variant="muted" className="leading-tight">
          Technical failures of external APIs grouped by service and type.
        </Text>
      </div>

      <Card className="bg-card border border-black/[0.06] py-0 gap-0 overflow-hidden shadow-[0_1px_0_0_rgba(15,23,42,0.02)]">
        <div className="flex items-start justify-between gap-4 px-5 pt-4 pb-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-muted-foreground" />
            <Text size="md" weight="semibold" className="leading-none tracking-tight">
              Service errors
            </Text>
            <Text size="xs" variant="muted" className="leading-none uppercase tracking-[0.08em]">
              · {periodLabel}
            </Text>
          </div>
          <Link
            to="/check-errors"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground/80 hover:text-foreground transition-colors"
          >
            View all <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <LoadingState />
        ) : error ? (
          <div className="px-5 py-6 text-sm text-destructive">{error}</div>
        ) : totalErrors === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="flex flex-wrap items-end gap-x-6 gap-y-3 px-5 pb-4">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-semibold tabular-nums tracking-tight leading-none">
                  {fmtNumber(totalErrors)}
                </span>
                <span className="text-xs text-muted-foreground leading-none">errors total</span>
              </div>
              {topGroups.length > 0 && (
                <div className="grid min-w-[260px] flex-1 grid-cols-[auto_1fr_auto] gap-x-3 gap-y-2 items-center">
                  {topGroups.map((g, idx) => {
                    const errKey = g.error_type as ErrorType;
                    const tone = isErrorType(errKey) ? ERROR_TYPE_TONE[errKey] : "slate";
                    const ratio = barMax > 0 ? Math.max(0.05, g.count / barMax) : 0;
                    const label = `${SERVICE_LABEL[g.service] ?? g.service} · ${ERROR_TYPE_LABEL[errKey] ?? g.error_type}`;
                    return (
                      <div key={`${g.service}-${g.error_type}-${idx}`} className="contents">
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {label}
                        </span>
                        <div className="h-1.5 min-w-0 w-full rounded-full bg-muted/60 overflow-hidden">
                          <div
                            className={cn("h-full rounded-full", TONE_BAR_CLASS[tone])}
                            style={{ width: `${Math.round(ratio * 100)}%` }}
                          />
                        </div>
                        <span className="min-w-[3.25rem] justify-self-end text-right text-xs font-semibold tabular-nums">
                          {fmtNumber(g.count)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="border-t">
              <div className="flex items-center px-5 py-2 bg-muted/30">
                <Text
                  size="xs"
                  variant="secondary"
                  weight="medium"
                  className="leading-none uppercase tracking-[0.08em]"
                >
                  All groups
                </Text>
              </div>
              <ul className="flex flex-col">
                {(data?.groups ?? []).map((g, idx, arr) => (
                  <GroupRow
                    key={`${g.service}-${g.error_type}-${idx}`}
                    group={g}
                    isLast={idx === arr.length - 1}
                  />
                ))}
              </ul>
            </div>

            {(data?.ns_error ?? 0) > 0 && (
              <div className="border-t flex items-center justify-between gap-3 px-5 py-3 bg-muted/20">
                <div className="flex flex-col gap-0.5">
                  <Text size="xs" weight="medium" className="leading-none">
                    NS Error / NSUndefined
                  </Text>
                  <Text size="xs" variant="muted" className="leading-tight">
                    Domain state — no NS records. Not a service failure.
                  </Text>
                </div>
                <span className="text-sm font-semibold tabular-nums text-foreground shrink-0">
                  {fmtNumber(data?.ns_error)}
                </span>
              </div>
            )}
          </>
        )}
      </Card>
    </section>
  );
}
