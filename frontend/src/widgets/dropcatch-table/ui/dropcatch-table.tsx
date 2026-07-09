import { useCallback, useMemo, useRef, useState } from "react";
import type { ColDef, ICellRendererParams, RowClassParams } from "ag-grid-community";
import { Link, useNavigate } from "react-router-dom";
import { domainDetailsNavState } from "@/shared/lib/domain-details-location";
import "@/shared/lib/ag-grid/register-modules";

import { ServerTable, type ServerTableHandle } from "@/shared/ui/server-table/server-table";
import { Button } from "@/shared/ui/kit/button";
import { StatusPill } from "@/shared/ui/status-pill/status-pill";
import { fmtDate, fmtDateTime } from "@/shared/lib/format/date";
import { cn } from "@/shared/lib/utils";
import {
  buildDropcatchExportUrl,
  EXPORT_MAX_LIMIT,
  getDropcatchAuctions,
  getDropcatchByStatus,
  type DropcatchExportFormat,
} from "@/entities/dropcatch/model/api";
import type {
  DropcatchAuctionsPageDto,
  DropcatchItemDto,
  DropcatchListKey,
  DropcatchPageDto,
  DropcatchQuery,
  DropcatchStatus,
} from "@/entities/dropcatch/model/types";
import { fmtAuctionMoney } from "@/entities/auction/lib/format-auction";
import { formatAuctionSourcesLabel } from "@/entities/auction/lib/format-auction-sources";
import type { DropcatchItemAuctionDto } from "@/entities/dropcatch/model/types";
import { useAuctionSourcesQuery } from "@/features/auction/model/queries";

const LIST_TAB_LABEL: Record<DropcatchListKey, string> = {
  "hot-domains": "Hot Domains",
  free: "Free Domains",
  backorder: "Backorder Domains",
  forsale: "Domain For Sale",
  auctions: "Domains in auctions",
  pending_delete: "Pending Delete",
  server_hold: "Server Hold",
};

import { useDropcatchStoreByKey } from "@/features/dropcatch-features/model/store";
import { DropcatchExportButtons } from "@/features/dropcatch-features/ui/dropcatch-export-buttons";
import {
  isMonitoringCheckableStatus,
  useBulkMonitoringCheckMutation,
} from "@/features/domain-actions/model/mutations";
import { isSuperAdmin, useCurrentUser } from "@/entities/auth";

type DropcatchRow = {
  id: number;
  domain: string;
  tld: string;
  status: string;
  dr: number | null;
  ur: number | null;
  traffic: number | null;
  ref_domains: number | null;
  drop_date: string | null;
  days_to_drop: number | null;
  whois_status: string | null;
  found_on_auction: boolean;
  auction_sources: string[];
  auctions: DropcatchItemAuctionDto[];
  created_at: string;
  updated_at: string;
};

function UrgencyBadge({ days }: { days: number | null }) {
  if (days == null) return <span className="text-muted-foreground">—</span>;

  if (days < 0) {
    const n = Math.abs(days);
    return (
      <span className="inline-flex items-center justify-center rounded-md px-2.5 py-1 text-xs font-medium bg-red-600 text-white">
        Overdue by {n}d
      </span>
    );
  }

  const color =
    days <= 1
      ? "bg-red-500 text-white"
      : days <= 3
        ? "bg-orange-400 text-white"
        : "bg-yellow-300 text-foreground";

  const label = days === 0 ? "Today" : `${days}d`;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-md px-2.5 py-1 text-xs font-medium",
        color,
      )}
    >
      {label}
    </span>
  );
}

function AuctionPriceCell({
  auctions,
  sourceNameByCode,
}: {
  auctions: DropcatchItemAuctionDto[];
  sourceNameByCode: Map<string, string>;
}) {
  const priced = auctionsWithPrice(auctions);
  if (priced.length === 0) {
    return <span className="text-muted-foreground">—</span>;
  }

  const showSource = priced.length > 1;

  return (
    <div className="flex flex-col gap-0.5 py-0.5 leading-snug">
      {priced.map((auction) => {
        const price = fmtAuctionMoney(auction.current_price, auction.currency);
        const buyNow = fmtAuctionMoney(auction.buy_now_price, auction.currency);
        const sourceLabel = sourceNameByCode.get(auction.source) ?? auction.source;

        return (
          <div key={`${auction.source}-${auction.auction_url ?? price ?? buyNow}`}>
            {showSource ? (
              <span className="text-xs text-muted-foreground">{sourceLabel}</span>
            ) : null}
            {price ? <div className="font-medium tabular-nums">{price}</div> : null}
            {buyNow ? (
              <div className="text-xs text-muted-foreground tabular-nums">Buy now {buyNow}</div>
            ) : null}
            {!price && !buyNow ? <span className="text-muted-foreground">—</span> : null}
          </div>
        );
      })}
    </div>
  );
}

function getDropcatchRowClass(p: RowClassParams<DropcatchRow>) {
  if (p.data?.status === "pending_delete") return "ag-row-status-pending-delete";
  if (p.data?.status === "free") return "ag-row-status-free";
  if (p.data?.status === "server_hold") return "ag-row-status-server-hold";
  return undefined;
}

const SORT_FIELDS: Partial<Record<string, NonNullable<DropcatchQuery["sort_by"]>>> = {
  domain: "domain",
  length: "length",
  status: "status",
  dr: "dr",
  ur: "ur",
  traffic: "traffic",
  referring_domains: "referring_domains",
  created_at: "created_at",
  updated_at: "updated_at",
};

function toNumOrNull(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  if (typeof v === "string") {
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

function fmtNumOrDash(v: unknown): string {
  if (v == null) return "—";
  if (typeof v === "number" && Number.isFinite(v)) return String(v);
  if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return v;
  return "—";
}

function pickAuctionsForRow(item: DropcatchItemDto): DropcatchItemAuctionDto[] {
  if (!Array.isArray(item.auctions)) return [];
  return item.auctions;
}

function auctionsWithPrice(auctions: DropcatchItemAuctionDto[]): DropcatchItemAuctionDto[] {
  const active = auctions.filter((a) => a.status === "active");
  const pool = active.length > 0 ? active : auctions;
  return pool.filter(
    (a) =>
      (a.current_price != null && Number.isFinite(a.current_price)) ||
      (a.buy_now_price != null && Number.isFinite(a.buy_now_price)),
  );
}

function dropcatchToRows(items: DropcatchItemDto[]): DropcatchRow[] {
  return items.map((x) => ({
    id: x.id,
    domain: x.domain,
    tld: x.tld,
    status: x.status,
    dr: toNumOrNull(x.dr),
    ur: toNumOrNull(x.ur),
    traffic: toNumOrNull(x.traffic),
    ref_domains: toNumOrNull(x.ref_domains),
    drop_date: x.drop_date ?? x.expiry_date ?? null,
    days_to_drop: x.days_to_drop ?? x.days_to_expiry ?? null,
    whois_status: x.whois_status ?? null,
    found_on_auction: x.found_on_auction === true,
    auction_sources: Array.isArray(x.auction_sources) ? x.auction_sources : [],
    auctions: pickAuctionsForRow(x),
    created_at: x.created_at,
    updated_at: x.updated_at,
  }));
}

type DropcatchListPageDto = DropcatchPageDto | DropcatchAuctionsPageDto;

export function DropcatchTable({ listKey }: { listKey: DropcatchListKey }) {
  const supportsExport = listKey !== "auctions";
  const navigate = useNavigate();
  const tableRef = useRef<ServerTableHandle<DropcatchRow>>(null);
  const [selectedCount, setSelectedCount] = useState(0);
  const bulkMonitoringMutation = useBulkMonitoringCheckMutation();
  const currentUser = useCurrentUser();
  const canRunMonitoringCheck = isSuperAdmin(currentUser);
  const sourcesQuery = useAuctionSourcesQuery({ enabled: true });
  const sourceNameByCode = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of sourcesQuery.data?.items ?? []) {
      map.set(s.source, s.name);
    }
    return map;
  }, [sourcesQuery.data]);

  const {
    filters,
    setFilters,
    resetFilters,
    page,
    setPage,
    pageSize,
    total,
    setTotal,
    setInitialTotalOnce,
    scrollTop,
    setScrollTop,
    getOffset,
  } = useDropcatchStoreByKey(listKey);
  const offset = getOffset();

  const apiStatus = listKey as DropcatchStatus;

  const fetcher = useCallback(
    (params: DropcatchQuery) =>
      listKey === "auctions"
        ? getDropcatchAuctions(params)
        : getDropcatchByStatus(apiStatus, params),
    [listKey, apiStatus],
  );
  const getItems = useCallback((data: DropcatchListPageDto) => data.items ?? [], []);
  const mapRows = useCallback((items: DropcatchItemDto[]) => dropcatchToRows(items), []);

  const handleSortChanged = useCallback(
    (colId: string | undefined, sortOrder: "asc" | "desc" | undefined) => {
      const sort_by = colId ? (SORT_FIELDS[colId] ?? undefined) : undefined;
      setFilters({ sort_by, sort_order: sort_by ? sortOrder : undefined });
    },
    [setFilters],
  );

  const exportParams = useMemo<DropcatchQuery>(
    () => ({ ...filters, limit: EXPORT_MAX_LIMIT, offset: 0 }),
    [filters],
  );

  const buildExportUrl = useCallback(
    (fmt: DropcatchExportFormat) => buildDropcatchExportUrl(apiStatus, exportParams, fmt),
    [apiStatus, exportParams],
  );

  const runBulkMonitoringCheck = useCallback(async () => {
    const rows = tableRef.current?.getSelectedRows() ?? [];
    const ids = rows.map((r) => r.id);
    if (ids.length === 0) return;
    try {
      await bulkMonitoringMutation.mutateAsync(ids);
      tableRef.current?.clearSelection();
      tableRef.current?.reload();
      setSelectedCount(0);
    } catch (e) {
      console.error(e);
    }
  }, [bulkMonitoringMutation]);

  const columnDefs = useMemo<ColDef<DropcatchRow>[]>(() => {
    const auctionPriceColumn: ColDef<DropcatchRow> = {
      headerName: "Price",
      colId: "auction_price",
      minWidth: 110,
      flex: 2,
      sortable: false,
      cellRenderer: (p: ICellRendererParams<DropcatchRow>) => (
        <AuctionPriceCell auctions={p.data?.auctions ?? []} sourceNameByCode={sourceNameByCode} />
      ),
    };

    const cols: ColDef<DropcatchRow>[] = [
      {
        headerName: "Domain",
        field: "domain",
        colId: "domain",
        minWidth: 220,
        flex: 3,
        sortable: true,
        filter: false,
        pinned: "left",
        lockPinned: true,
        cellRenderer: (p: ICellRendererParams<DropcatchRow>) => {
          const id = p.data?.id;
          return (
            <Link
              to={`/search/${id}`}
              state={domainDetailsNavState("dropcatch")}
              onClick={(e) => e.stopPropagation()}
              className="text-primary hover:underline font-medium"
            >
              {p.value ?? "-"}
            </Link>
          );
        },
      },

      { headerName: "TLD", field: "tld", minWidth: 80, flex: 1, sortable: false },

      {
        headerName: "Status",
        field: "status",
        colId: "status",
        minWidth: 200,
        flex: 2,
        sortable: true,
        cellRenderer: (p: ICellRendererParams<DropcatchRow>) => (
          <StatusPill value={p.value ?? "-"} />
        ),
      },

      {
        headerName: "Length",
        colId: "length",
        minWidth: 90,
        flex: 1,
        sortable: true,
        valueGetter: (p) => (p.data?.domain ? p.data.domain.split(".")[0].length : null),
        valueFormatter: (p) => fmtNumOrDash(p.value),
        type: "numericColumn",
      },

      {
        headerName: "DR",
        field: "dr",
        colId: "dr",
        minWidth: 75,
        flex: 1,
        sortable: true,
        unSortIcon: true,
        sortingOrder: ["desc", "asc", null],
        suppressHeaderMenuButton: true,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },
      {
        headerName: "UR",
        field: "ur",
        colId: "ur",
        minWidth: 75,
        flex: 1,
        sortable: true,
        unSortIcon: true,
        sortingOrder: ["desc", "asc", null],
        suppressHeaderMenuButton: true,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },
      {
        headerName: "Traffic",
        field: "traffic",
        colId: "traffic",
        minWidth: 95,
        flex: 2,
        sortable: true,
        unSortIcon: true,
        sortingOrder: ["desc", "asc", null],
        suppressHeaderMenuButton: true,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },
      {
        headerName: "Ref. domains",
        field: "ref_domains",
        colId: "referring_domains",
        minWidth: 120,
        flex: 2,
        sortable: true,
        unSortIcon: true,
        sortingOrder: ["desc", "asc", null],
        suppressHeaderMenuButton: true,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },

      {
        headerName: "Auction",
        colId: "auction",
        minWidth: 150,
        maxWidth: 220,
        flex: 2,
        sortable: false,
        headerTooltip: "Domain has active auction listings.",
        valueGetter: (p) => {
          if (!p.data?.found_on_auction) return "";
          return formatAuctionSourcesLabel(p.data.auction_sources, sourceNameByCode);
        },
        cellRenderer: (p: ICellRendererParams<DropcatchRow>) => {
          if (!p.data?.found_on_auction) {
            return <span className="text-muted-foreground">—</span>;
          }
          const label = formatAuctionSourcesLabel(p.data.auction_sources, sourceNameByCode);
          return (
            <span
              className="inline-flex items-center rounded-md border border-sky-500/40 bg-sky-500/10 px-2 py-0.5 text-xs font-medium text-sky-800 dark:text-sky-300"
              title="Domain has active auction listings"
            >
              {label || "On auction"}
            </span>
          );
        },
      },

      ...(listKey === "auctions" ? [auctionPriceColumn] : []),

      {
        headerName: "Drop date",
        field: "drop_date",
        minWidth: 125,
        flex: 2,
        sortable: false,
        valueFormatter: (p) => fmtDate(p.value as string | null | undefined),
      },
      {
        headerName: "Days to drop",
        field: "days_to_drop",
        minWidth: 200,
        flex: 3,
        sortable: false,
        wrapHeaderText: true,
        autoHeaderHeight: true,
        cellRenderer: (p: ICellRendererParams<DropcatchRow>) => (
          <UrgencyBadge days={(p.value as number | null) ?? null} />
        ),
      },

      {
        headerName: "Created",
        field: "created_at",
        colId: "created_at",
        minWidth: 170,
        flex: 3,
        sortable: true,
        valueFormatter: (p) => fmtDateTime(p.value),
      },
      {
        headerName: "Updated",
        field: "updated_at",
        colId: "updated_at",
        minWidth: 170,
        flex: 3,
        sortable: true,
        valueFormatter: (p) => fmtDateTime(p.value),
      },
    ];

    return cols;
  }, [listKey, sourceNameByCode]);

  return (
    <ServerTable<DropcatchRow, DropcatchQuery, DropcatchItemDto, DropcatchListPageDto>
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
      setInitialTotalOnce={setInitialTotalOnce}
      scrollTop={scrollTop}
      setScrollTop={setScrollTop}
      hideSearch
      hideFilters
      debounceMs={250}
      queryScope={`dropcatch-${listKey}`}
      columnDefs={columnDefs}
      defaultColDef={{ cellClass: "ag-cell-vcenter" }}
      headerHeight={48}
      rowHeight={43}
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
      getRowClass={(p: RowClassParams<DropcatchRow>) => getDropcatchRowClass(p)}
      csvFileName={`dropcatch-${listKey}`}
      enableRowSelection={canRunMonitoringCheck}
      isRowSelectable={(row) => isMonitoringCheckableStatus(row.status)}
      getRowIdFromRow={(row) => String(row.id)}
      onRowSelectionCountChange={setSelectedCount}
      rightSlot={
        <div className="flex items-center gap-3 shrink-0">
          {supportsExport ? (
            <DropcatchExportButtons buildUrl={buildExportUrl} fileName={LIST_TAB_LABEL[listKey]} />
          ) : null}

          {canRunMonitoringCheck ? (
            <>
              <span className="text-sm text-muted-foreground whitespace-nowrap ml-2">
                Selected: {selectedCount}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-9"
                disabled={selectedCount === 0 || bulkMonitoringMutation.isPending}
                onClick={() => void runBulkMonitoringCheck()}
              >
                {bulkMonitoringMutation.isPending ? "Running..." : "Check now"}
              </Button>
            </>
          ) : null}
        </div>
      }
    />
  );
}
