import { useCallback, useMemo, useRef } from "react";
import type { ColDef, ICellRendererParams } from "ag-grid-community";
import { ExternalLink } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { ServerTable } from "@/shared/ui/server-table/server-table";
import { StatusPill } from "@/shared/ui/status-pill/status-pill";
import { fmtShortEn } from "@/shared/lib/format/date";
import { cn } from "@/shared/lib/utils";
import { domainDetailsNavState } from "@/shared/lib/domain-details-location";
import "@/shared/lib/ag-grid/register-modules";

import {
  buildHotDomainsExportUrl,
  EXPORT_MAX_LIMIT,
  getHotDomains,
} from "@/entities/dropcatch/model/api";
import type {
  DropcatchQuery,
  HotDomainItemDto,
  HotDomainsPageDto,
  HotDomainSortBy,
  HotDomainType,
} from "@/entities/dropcatch/model/types";
import { useDropcatchHotDomainsStore } from "@/features/dropcatch-features/model/store";
import { DropcatchExportButtons } from "@/features/dropcatch-features/ui/dropcatch-export-buttons";

type HotDomainRow = {
  id: number;
  domain: string;
  tld: string;
  status: string;
  types: HotDomainType[];
  auction_source: string | null;
  auction_url: string | null;
  auction_end_time: string | null;
  price: number | null;
  currency: string | null;
  for_sale: boolean;
  for_sale_source: string | null;
  score: number | null;
  dr: number | null;
  traffic: number | null;
};

function fmtNumOrDash(v: unknown): string {
  if (v == null) return "—";
  if (typeof v === "number" && Number.isFinite(v)) return String(v);
  return "—";
}

function fmtMoney(price: number | null, currency: string | null): string {
  if (price == null) return "—";
  const sym = currency === "USD" ? "$" : currency === "EUR" ? "€" : (currency ?? "");
  return `${sym}${price.toLocaleString("en-US")}`;
}

function TypesBadges({ types }: { types: HotDomainType[] }) {
  const labels: Record<HotDomainType, { label: string; cls: string }> = {
    auction: {
      label: "Auction",
      cls: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/30 dark:text-amber-300",
    },
    forsale: {
      label: "For Sale",
      cls: "bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-900/30 dark:text-sky-300",
    },
    free: {
      label: "Free",
      cls: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/30 dark:text-emerald-300",
    },
  };

  return (
    <div className="flex flex-wrap gap-1">
      {types.map((t) => {
        const { label, cls } = labels[t];
        return (
          <span
            key={t}
            className={cn(
              "inline-flex items-center rounded-md border px-1.5 py-0.5 text-[11px] font-medium leading-none",
              cls,
            )}
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}

function ScoreBadge({ score }: { score: number | null }) {
  if (score == null) return <span className="text-muted-foreground">—</span>;

  const cls =
    score <= 20
      ? "text-emerald-700 dark:text-emerald-400"
      : score <= 50
        ? "text-amber-600 dark:text-amber-400"
        : "text-red-600 dark:text-red-400";

  return <span className={cn("tabular-nums font-medium", cls)}>{score}</span>;
}

function AuctionEndCell({ endTime }: { endTime: string | null }) {
  if (!endTime) return <span className="text-muted-foreground">—</span>;

  const end = new Date(endTime);
  const now = new Date();
  const diffMs = end.getTime() - now.getTime();
  const diffH = Math.floor(diffMs / (1000 * 60 * 60));
  const diffM = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  const label = diffMs <= 0 ? "Ended" : diffH > 0 ? `${diffH}h ${diffM}m` : `${diffM}m`;

  const urgency =
    diffMs <= 0
      ? "text-muted-foreground"
      : diffH < 1
        ? "text-red-600 font-semibold dark:text-red-400"
        : diffH < 6
          ? "text-orange-500 font-medium dark:text-orange-400"
          : "text-foreground";

  return (
    <div className="leading-tight">
      <div className={cn("text-xs tabular-nums", urgency)}>{label}</div>
      <div className="text-[10px] text-muted-foreground">{fmtShortEn(endTime)}</div>
    </div>
  );
}

const SORT_MAP: Partial<Record<string, HotDomainSortBy>> = {
  auction_end_time: "end_time",
  price: "price",
  score: "score",
};

function narrowHotSortBy(v: unknown): HotDomainSortBy | undefined {
  if (v === "end_time" || v === "price" || v === "score") return v;
  return undefined;
}

function mapRow(item: HotDomainItemDto): HotDomainRow {
  return {
    id: item.id,
    domain: item.domain,
    tld: item.tld,
    status: item.status,
    types: item.types,
    auction_source: item.auction_source ?? null,
    auction_url: item.auction_url ?? null,
    auction_end_time: item.auction_end_time ?? null,
    price: item.price ?? null,
    currency: item.currency ?? null,
    for_sale: item.for_sale,
    for_sale_source: item.for_sale_source ?? null,
    score: item.score ?? null,
    dr: item.dr ?? null,
    traffic: item.traffic ?? null,
  };
}

export function HotDomainsTable() {
  const navigate = useNavigate();
  const tableRef = useRef(null);

  const filters = useDropcatchHotDomainsStore((s) => s.filters);
  const setFilters = useDropcatchHotDomainsStore((s) => s.setFilters);
  const resetFilters = useDropcatchHotDomainsStore((s) => s.resetFilters);
  const page = useDropcatchHotDomainsStore((s) => s.page);
  const setPage = useDropcatchHotDomainsStore((s) => s.setPage);
  const pageSize = useDropcatchHotDomainsStore((s) => s.pageSize);
  const offset = useDropcatchHotDomainsStore((s) => s.getOffset());
  const total = useDropcatchHotDomainsStore((s) => s.total);
  const setTotal = useDropcatchHotDomainsStore((s) => s.setTotal);
  const scrollTop = useDropcatchHotDomainsStore((s) => s.scrollTop);
  const setScrollTop = useDropcatchHotDomainsStore((s) => s.setScrollTop);

  const buildExportUrl = useCallback(
    (fmt: Parameters<typeof buildHotDomainsExportUrl>[1]) =>
      buildHotDomainsExportUrl(
        {
          search: filters.search,
          type: filters.type,
          sort_by: narrowHotSortBy(filters.sort_by),
          sort_order: filters.sort_order,
          limit: EXPORT_MAX_LIMIT,
          offset: 0,
        },
        fmt,
      ),
    [filters],
  );

  const fetcher = useCallback(
    (params: DropcatchQuery & Partial<{ limit: number; offset: number }>) =>
      getHotDomains({
        search: params.search,
        type: params.type,
        sort_by: params.sort_by as HotDomainSortBy | undefined,
        sort_order: params.sort_order,
        limit: params.limit,
        offset: params.offset,
      }),
    [],
  );

  const getItems = useCallback((data: HotDomainsPageDto) => data.items ?? [], []);
  const mapRows = useCallback((items: HotDomainItemDto[]) => items.map(mapRow), []);

  const handleSortChanged = useCallback(
    (colId: string | undefined, sortOrder: "asc" | "desc" | undefined) => {
      const sort_by = colId ? (SORT_MAP[colId] ?? undefined) : undefined;
      setFilters({ sort_by, sort_order: sort_by ? sortOrder : undefined });
    },
    [setFilters],
  );

  const columnDefs = useMemo<ColDef<HotDomainRow>[]>(
    () => [
      {
        headerName: "Domain",
        field: "domain",
        colId: "domain",
        minWidth: 220,
        flex: 3,
        sortable: false,
        pinned: "left",
        lockPinned: true,
        cellRenderer: (p: ICellRendererParams<HotDomainRow>) => (
          <Link
            to={`/search/${p.data?.id}`}
            state={domainDetailsNavState("dropcatch")}
            onClick={(e) => e.stopPropagation()}
            className="text-primary hover:underline font-medium"
          >
            {p.value ?? "—"}
          </Link>
        ),
      },
      {
        headerName: "Types",
        field: "types",
        colId: "types",
        minWidth: 160,
        flex: 2,
        sortable: false,
        cellRenderer: (p: ICellRendererParams<HotDomainRow>) => (
          <TypesBadges types={p.data?.types ?? []} />
        ),
      },
      {
        headerName: "Status",
        field: "status",
        colId: "status",
        minWidth: 180,
        flex: 2,
        sortable: false,
        cellRenderer: (p: ICellRendererParams<HotDomainRow>) => (
          <StatusPill value={p.value ?? "—"} />
        ),
      },
      {
        headerName: "DR",
        field: "dr",
        colId: "dr",
        minWidth: 70,
        flex: 1,
        sortable: false,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },
      {
        headerName: "Traffic",
        field: "traffic",
        colId: "traffic",
        minWidth: 90,
        flex: 1,
        sortable: false,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },
      {
        headerName: "Score",
        field: "score",
        colId: "score",
        minWidth: 80,
        flex: 1,
        sortable: true,
        unSortIcon: true,
        sortingOrder: ["asc", "desc", null],
        suppressHeaderMenuButton: true,
        headerTooltip: "SpamZilla Score: 1 = clean, 100 = spam. Lower is better.",
        cellRenderer: (p: ICellRendererParams<HotDomainRow>) => (
          <ScoreBadge score={p.data?.score ?? null} />
        ),
      },
      {
        headerName: "Price",
        field: "price",
        colId: "price",
        minWidth: 100,
        flex: 1,
        sortable: true,
        unSortIcon: true,
        sortingOrder: ["asc", "desc", null],
        suppressHeaderMenuButton: true,
        cellRenderer: (p: ICellRendererParams<HotDomainRow>) =>
          fmtMoney(p.data?.price ?? null, p.data?.currency ?? null),
      },
      {
        headerName: "Ends in",
        field: "auction_end_time",
        colId: "auction_end_time",
        minWidth: 140,
        flex: 2,
        sortable: true,
        unSortIcon: true,
        sortingOrder: ["asc", "desc", null],
        suppressHeaderMenuButton: true,
        cellRenderer: (p: ICellRendererParams<HotDomainRow>) => (
          <AuctionEndCell endTime={p.data?.auction_end_time ?? null} />
        ),
      },
      {
        headerName: "Auction source",
        colId: "auction_source",
        minWidth: 140,
        flex: 2,
        sortable: false,
        cellRenderer: (p: ICellRendererParams<HotDomainRow>) => {
          const { auction_source, auction_url } = p.data ?? {};
          if (!auction_source) return <span className="text-muted-foreground">—</span>;
          if (auction_url) {
            return (
              <a
                href={auction_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-primary hover:underline text-xs"
              >
                {auction_source}
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            );
          }
          return <span className="text-xs">{auction_source}</span>;
        },
      },
      {
        headerName: "For Sale source",
        colId: "for_sale_source",
        minWidth: 140,
        flex: 2,
        sortable: false,
        cellRenderer: (p: ICellRendererParams<HotDomainRow>) => {
          const { for_sale, for_sale_source } = p.data ?? {};
          if (!for_sale) return <span className="text-muted-foreground">—</span>;
          if (for_sale_source) {
            return (
              <a
                href={for_sale_source}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-primary hover:underline text-xs"
              >
                For Sale
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            );
          }
          return <span className="text-xs text-muted-foreground">For Sale</span>;
        },
      },
    ],
    [],
  );

  return (
    <ServerTable<HotDomainRow, DropcatchQuery, HotDomainItemDto, HotDomainsPageDto>
      ref={tableRef}
      fetcher={fetcher}
      getItems={getItems}
      mapRows={mapRows}
      filters={filters}
      setFilters={setFilters}
      page={page}
      setPage={setPage}
      pageSize={pageSize}
      offset={offset}
      total={total}
      setTotal={setTotal}
      scrollTop={scrollTop}
      setScrollTop={setScrollTop}
      hideSearch
      hideFilters
      debounceMs={250}
      queryScope="dropcatch-hot-domains"
      columnDefs={columnDefs}
      defaultColDef={{ cellClass: "ag-cell-vcenter" }}
      headerHeight={48}
      rowHeight={48}
      rowClick={(row, e) => {
        const target = e.event?.target as HTMLElement | null;
        if (target?.closest("a,button,input,[role='button']")) return;
        navigate(`/search/${row.id}`, { state: domainDetailsNavState("dropcatch") });
      }}
      onResetFilters={() => {
        setPage(1);
        resetFilters();
      }}
      onSortChanged={handleSortChanged}
      csvFileName="dropcatch-hot-domains"
      rightSlot={<DropcatchExportButtons buildUrl={buildExportUrl} fileName="Hot Domains" />}
    />
  );
}
