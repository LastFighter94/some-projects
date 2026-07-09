import { useEffect, useState } from "react";
import { ExternalLink } from "lucide-react";

import { getDashboardParsers } from "@/entities/dashboard/model/api";
import type { DashboardParsersDto, ParserRowDto } from "@/entities/dashboard/model/types";
import { fmtRelative } from "@/shared/lib/format/date";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";
import { fmtNumber } from "@/shared/ui/dashboard";

async function fetchParsers(): Promise<DashboardParsersDto> {
  return getDashboardParsers();
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const STATUS_DOT: Record<ParserRowDto["last_status"], string> = {
  ok: "bg-emerald-500",
  error: "bg-rose-500",
  pending: "bg-slate-400",
};
const STATUS_LABEL: Record<ParserRowDto["last_status"], string> = {
  ok: "OK",
  error: "Error",
  pending: "Pending",
};
const STATUS_TEXT: Record<ParserRowDto["last_status"], string> = {
  ok: "text-emerald-600",
  error: "text-rose-500",
  pending: "text-slate-400",
};

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function fmtInterval(h: number): string {
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  return `${d}d`;
}

// ─── Summary row ─────────────────────────────────────────────────────────────

type SummaryItem = { label: string; value: number; danger?: boolean };

function SummaryGrid({ items, isLoading }: { items: SummaryItem[]; isLoading: boolean }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-px bg-black/[0.06] border border-black/[0.06] rounded-lg overflow-hidden">
      {items.map((item) => (
        <div key={item.label} className="bg-card px-4 py-3 flex flex-col gap-1">
          <Text size="xs" variant="muted" className="leading-none">
            {item.label}
          </Text>
          {isLoading ? (
            <Loader size={14} />
          ) : (
            <span
              className={cn(
                "text-xl font-semibold tabular-nums leading-none",
                item.danger && item.value > 0 && "text-rose-500",
              )}
            >
              {fmtNumber(item.value)}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Source row ──────────────────────────────────────────────────────────────

function SourceRow({
  row,
  idx,
  isLoading,
}: {
  row: ParserRowDto;
  idx: number;
  isLoading: boolean;
}) {
  // group on tr + group-hover on sticky td keeps hover visually consistent
  const cell = (v: number) =>
    isLoading ? <Loader size={12} /> : <span className="tabular-nums">{fmtNumber(v)}</span>;

  return (
    <tr
      className={cn(
        "border-t border-black/[0.05] transition-colors hover:bg-muted/30",
        idx === 0 && "border-t-0",
      )}
    >
      {/* Source URL — sticky */}
      <td className="py-2 pl-5 pr-3 sticky left-0 bg-card z-10 shadow-[1px_0_0_0_rgba(0,0,0,0.06)] max-w-[220px]">
        <div className="flex items-center gap-1.5 min-w-0">
          {!row.enabled && (
            <span
              className="shrink-0 inline-block h-1.5 w-1.5 rounded-full bg-muted-foreground/40"
              title="Disabled"
            />
          )}
          <a
            href={row.source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm truncate max-w-[180px] hover:underline text-foreground/90"
            title={row.source_url}
          >
            {hostOf(row.source_url)}
          </a>
          <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground/50" />
        </div>
      </td>

      {/* Enabled */}
      <td className="py-2 px-3 text-right">
        <span
          className={cn(
            "text-xs font-medium",
            row.enabled ? "text-emerald-600" : "text-muted-foreground/60",
          )}
        >
          {row.enabled ? "On" : "Off"}
        </span>
      </td>

      {/* Status */}
      <td className="py-2 px-3 text-right">
        <span
          className={cn(
            "inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap",
            STATUS_TEXT[row.last_status],
          )}
        >
          <span className={cn("h-1.5 w-1.5 rounded-full shrink-0", STATUS_DOT[row.last_status])} />
          {STATUS_LABEL[row.last_status]}
        </span>
      </td>

      {/* Depth */}
      <td className="py-2 px-3 text-right text-sm text-muted-foreground tabular-nums">
        {row.depth}
      </td>

      {/* Interval */}
      <td className="py-2 px-3 text-right text-sm text-muted-foreground">
        {fmtInterval(row.interval_hours)}
      </td>

      {/* Last run */}
      <td className="py-2 px-3 text-right text-xs text-muted-foreground whitespace-nowrap">
        {row.last_run_at ? fmtRelative(row.last_run_at) : "—"}
      </td>

      {/* Runs */}
      <td className="py-2 px-3 text-right text-sm text-muted-foreground">{cell(row.run_count)}</td>

      {/* Links */}
      <td className="py-2 px-3 text-right text-sm text-muted-foreground">
        {cell(row.links_found)}
      </td>

      {/* Found */}
      <td className="py-2 px-3 text-right text-sm text-muted-foreground">
        {cell(row.domains_found)}
      </td>

      {/* Added */}
      <td className="py-2 px-3 text-right text-sm font-medium">{cell(row.domains_added)}</td>

      {/* Skipped */}
      <td className="py-2 px-3 text-right text-sm text-muted-foreground">
        {cell(row.domains_skipped)}
      </td>

      {/* Errors */}
      <td className="py-2 pl-3 pr-5 text-right">
        <div className="flex flex-col items-end gap-0.5">
          {isLoading ? (
            <Loader size={12} />
          ) : (
            <span
              className={cn(
                "text-sm tabular-nums font-medium",
                row.errors_count > 0 ? "text-rose-500" : "text-muted-foreground",
              )}
            >
              {fmtNumber(row.errors_count)}
            </span>
          )}
          {row.last_error ? (
            <span
              className="text-xs text-rose-500/80 max-w-[120px] truncate"
              title={row.last_error}
            >
              {row.last_error}
            </span>
          ) : null}
        </div>
      </td>
    </tr>
  );
}

// ─── Main export ─────────────────────────────────────────────────────────────

const TABLE_COLS = [
  "Source",
  "Enabled",
  "Status",
  "Depth",
  "Interval",
  "Last run",
  "Runs",
  "Links",
  "Found",
  "Added",
  "Skipped",
  "Errors",
] as const;

export function DashboardParsersSection() {
  const [data, setData] = useState<DashboardParsersDto | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const payload = await fetchParsers();
        if (!cancelled) setData(payload);
      } catch (e) {
        if (!cancelled) setError(getErrorMessage(e));
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const s = data?.summary;

  const summaryItems: SummaryItem[] = [
    { label: "Total sources", value: s?.total_sources ?? 0 },
    { label: "Active", value: s?.active_sources ?? 0 },
    { label: "Disabled", value: s?.disabled_sources ?? 0 },
    { label: "With errors", value: s?.sources_with_errors ?? 0, danger: true },
    { label: "Links found", value: s?.total_links_found ?? 0 },
    { label: "Domains found", value: s?.total_domains_found ?? 0 },
    { label: "Domains added", value: s?.total_domains_added ?? 0 },
    { label: "Domains skipped", value: s?.total_domains_skipped ?? 0 },
    { label: "Blacklisted", value: s?.total_blacklisted ?? 0 },
  ];

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Text size="md" weight="semibold" className="leading-none tracking-tight">
          Parsers
        </Text>
        <Text size="xs" variant="muted" className="leading-tight">
          Automated domain source crawlers — cumulative stats.
        </Text>
      </div>

      {error ? (
        <Text variant="danger" size="sm">
          {error}
        </Text>
      ) : (
        <>
          {/* Summary grid */}
          <SummaryGrid items={summaryItems} isLoading={isLoading && !data} />

          {/* Sources table */}
          <Card className="bg-card border border-black/[0.06] py-0 gap-0 shadow-[0_1px_0_0_rgba(15,23,42,0.02)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-black/[0.06] bg-muted/30">
                    {TABLE_COLS.map((col, i) => (
                      <th
                        key={col}
                        className={cn(
                          "py-2 px-3 whitespace-nowrap",
                          i === 0
                            ? "pl-5 sticky left-0 bg-card z-10 shadow-[1px_0_0_0_rgba(0,0,0,0.06)] text-left"
                            : "text-right",
                          i === TABLE_COLS.length - 1 && "pr-5",
                        )}
                      >
                        <Text
                          size="xs"
                          variant="muted"
                          weight="medium"
                          className="uppercase tracking-[0.08em]"
                        >
                          {col}
                        </Text>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {isLoading && !data ? (
                    <tr>
                      <td colSpan={TABLE_COLS.length} className="py-6 text-center">
                        <Loader size={18} />
                      </td>
                    </tr>
                  ) : (
                    (data?.sources ?? []).map((row, idx) => (
                      <SourceRow
                        key={`${row.source_url}-${idx}`}
                        row={row}
                        idx={idx}
                        isLoading={isLoading}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {data?.sources && data.sources.length > 0 ? (
              <div className="border-t border-black/[0.06] px-5 py-2 bg-muted/20">
                <Text size="xs" variant="muted">
                  {data.sources.length} sources
                </Text>
              </div>
            ) : null}
          </Card>
        </>
      )}
    </section>
  );
}
