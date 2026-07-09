import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, ChevronsUpDown } from "lucide-react";

import { getDashboardTldStats } from "@/entities/dashboard/model/api";
import type { TldStatDto, MainDashboardPeriod } from "@/entities/dashboard/model/types";
import { useMainDashboardStore } from "@/entities/dashboard/model/main-dashboard.store";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";
import { fmtNumber } from "@/shared/ui/dashboard";

async function fetchTldStats(period: MainDashboardPeriod): Promise<TldStatDto[]> {
  return getDashboardTldStats(period);
}

// ─── Columns ─────────────────────────────────────────────────────────────────

type ColKey = keyof Omit<TldStatDto, "tld">;

type ColDef = {
  key: ColKey;
  label: string;
  highlight?: boolean;
};

const COLS: ColDef[] = [
  { key: "total", label: "Total", highlight: true },
  { key: "active", label: "Active" },
  { key: "free", label: "Free", highlight: true },
  { key: "backorder", label: "Backorder", highlight: true },
  { key: "auction", label: "Auction", highlight: true },
  { key: "for_sale", label: "For sale" },
  { key: "pending_delete", label: "Pend. del." },
  { key: "redemption", label: "Redemption" },
  { key: "blacklist", label: "Blacklist" },
  { key: "ns_error", label: "NS Error" },
];

type SortDir = "asc" | "desc";

const PAGE_SIZE = 20;

// ─── Component ───────────────────────────────────────────────────────────────

export function DashboardTldStatsSection() {
  const period = useMainDashboardStore((s) => s.period);

  const [data, setData] = useState<TldStatDto[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<ColKey>("total");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setData(null);
      setPage(1);
      setIsLoading(true);
      setError(null);
      try {
        const payload = await fetchTldStats(period);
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
  }, [period]);

  const sorted = useMemo(() => {
    if (!data) return [];
    return [...data].sort((a, b) => {
      const av = a[sortKey] ?? 0;
      const bv = b[sortKey] ?? 0;
      return sortDir === "desc" ? bv - av : av - bv;
    });
  }, [data, sortKey, sortDir]);

  const totalPages = Math.ceil((sorted.length || 0) / PAGE_SIZE);
  const pageRows = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const rangeFrom = sorted.length === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const rangeTo = Math.min(page * PAGE_SIZE, sorted.length);

  const handleSort = (key: ColKey) => {
    setPage(1);
    if (key === sortKey) {
      setSortDir((d) => (d === "desc" ? "asc" : "desc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const SortIcon = ({ col }: { col: ColKey }) => {
    if (col !== sortKey) return <ChevronsUpDown className="h-3 w-3 opacity-40" />;
    return sortDir === "desc" ? (
      <ChevronDown className="h-3 w-3" />
    ) : (
      <ChevronUp className="h-3 w-3" />
    );
  };

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Text size="md" weight="semibold" className="leading-none tracking-tight">
          TLD stats
        </Text>
        <Text size="xs" variant="muted" className="leading-tight">
          Top domain zones by total count. Click a column header to sort.
        </Text>
      </div>

      {error ? (
        <Text variant="danger" size="sm">
          {error}
        </Text>
      ) : (
        <Card className="bg-card border border-black/[0.06] py-0 gap-0 shadow-[0_1px_0_0_rgba(15,23,42,0.02)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-black/[0.06] bg-muted/30">
                  {/* TLD column — not sortable */}
                  <th className="py-2 pl-5 pr-3 sticky left-0 bg-card z-10 shadow-[1px_0_0_0_rgba(0,0,0,0.06)]">
                    <Text
                      size="xs"
                      variant="muted"
                      weight="medium"
                      className="uppercase tracking-[0.08em]"
                    >
                      TLD
                    </Text>
                  </th>
                  {COLS.map((col) => (
                    <th key={col.key} className="py-2 px-3 last:pr-5 text-right">
                      <button
                        type="button"
                        onClick={() => handleSort(col.key)}
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.08em] transition-colors",
                          "hover:text-foreground",
                          sortKey === col.key ? "text-foreground" : "text-muted-foreground",
                        )}
                      >
                        {col.label}
                        <SortIcon col={col.key} />
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {isLoading && !data ? (
                  <tr>
                    <td colSpan={COLS.length + 1} className="py-6 text-center">
                      <Loader size={18} />
                    </td>
                  </tr>
                ) : (
                  pageRows.map((row, idx) => (
                    <tr
                      key={row.tld}
                      className={cn(
                        "border-t border-black/[0.05] transition-colors hover:bg-muted/30",
                        idx === 0 && "border-t-0",
                      )}
                    >
                      <td className="py-2 pl-5 pr-3 sticky left-0 bg-card z-10 shadow-[1px_0_0_0_rgba(0,0,0,0.06)]">
                        <span className="text-sm font-medium tabular-nums">.{row.tld}</span>
                      </td>
                      {COLS.map((col) => (
                        <td
                          key={col.key}
                          className={cn(
                            "py-2 px-3 last:pr-5 text-right text-sm tabular-nums",
                            sortKey === col.key
                              ? "text-foreground font-medium"
                              : "text-muted-foreground",
                            col.highlight &&
                              row[col.key] > 0 &&
                              sortKey !== col.key &&
                              "text-foreground/80",
                          )}
                        >
                          {isLoading ? <Loader size={12} /> : fmtNumber(row[col.key])}
                        </td>
                      ))}
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {sorted.length > 0 ? (
            <div className="border-t border-black/[0.06] px-4 py-2 bg-muted/20 flex items-center justify-between gap-3">
              <Text size="xs" variant="muted">
                {rangeFrom}–{rangeTo} of {sorted.length} zones
              </Text>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="inline-flex items-center justify-center h-6 w-6 rounded text-xs text-muted-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-default transition-colors"
                >
                  ‹
                </button>
                <Text size="xs" variant="muted" className="tabular-nums px-1">
                  {page} / {totalPages}
                </Text>
                <button
                  type="button"
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="inline-flex items-center justify-center h-6 w-6 rounded text-xs text-muted-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-default transition-colors"
                >
                  ›
                </button>
              </div>
            </div>
          ) : null}
        </Card>
      )}
    </section>
  );
}
