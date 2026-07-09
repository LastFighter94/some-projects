import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import type { ColDef, ICellRendererParams, RowClassParams } from "ag-grid-community";
import "@/shared/lib/ag-grid/register-modules";
import { Check, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import type { UseBoundStore, StoreApi } from "zustand";

import { domainDetailsNavState } from "@/shared/lib/domain-details-location";

import { ServerTable, type ServerTableHandle } from "@/shared/ui/server-table/server-table";
import { canFetchAhrefs, useCurrentUser } from "@/entities/auth";
import { formatAuctionSourcesLabel } from "@/entities/auction/lib/format-auction-sources";
import { domainsFilterFields } from "@/entities/domain/model/filters.schema";
import { detectTldInput } from "@/entities/domain/lib/detect-tld-input";
import { domainsToSearchRows, type SearchRow } from "@/entities/domain/model/mappers";
import type {
  DomainsSortBy,
  DomainsListDataDto,
  DomainsListItemDto,
  DomainsQuery,
  SortOrder,
} from "@/entities/domain/model/types";
import {
  isMonitoringCheckableStatus,
  useBulkMonitoringCheckMutation,
} from "@/features/domain-actions/model/mutations";
import { MetricsActionMenu } from "@/features/domain-actions/ui/metrics-action-menu";
import { formatWhoisStatus } from "@/entities/domain/lib/format-whois-status";
import { StatusPill } from "@/shared/ui/status-pill/status-pill";
import { fmtDate, fmtDateTime } from "@/shared/lib/format/date";

type DomainsFiltersState = {
  filters: DomainsQuery;
  defaultFilters: DomainsQuery;

  page: number;
  pageSize: number;
  total: number;

  scrollTop: number;

  setFilters: (patch: Partial<DomainsQuery>) => void;
  resetFilters: () => void;

  setPage: (page: number) => void;

  setTotal: (n: number) => void;
  setInitialTotalOnce: (total: number) => void;

  setScrollTop: (n: number) => void;

  getOffset: () => number;
};

export type DomainsFiltersStore = UseBoundStore<StoreApi<DomainsFiltersState>>;

type DomainsFetcher = (params: DomainsQuery) => Promise<DomainsListDataDto>;

export type DomainsTableProps = {
  fetcher: DomainsFetcher;
  store: DomainsFiltersStore;
  /** Unique React Query cache key (required: parser/ahrefs can share identical params). */
  queryScope: string;
  csvFileName?: string;
  topSlot?: ReactNode;
  /** Maps backend auction source codes (e.g. "aftermarket") to display names. */
  sourceNameByCode?: Map<string, string>;
};

const SORT_FIELDS: Partial<Record<keyof SearchRow, DomainsSortBy>> = {
  domain: "domain",
  tld: "tld",
  status: "status",
  dr: "dr",
  traffic: "traffic",
  created_at: "created_at",
  updated_at: "updated_at",
};

function fmtNumOrDash(v: unknown): string {
  if (v == null) return "—";
  if (typeof v === "number" && Number.isFinite(v)) return String(v);
  if (typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v))) return v;
  return "—";
}

function BoolCell({ value }: { value: boolean }) {
  return value ? (
    <Check className="h-4 w-4 text-emerald-600" />
  ) : (
    <X className="h-4 w-4 text-muted-foreground/50" />
  );
}

export function DomainsTable({
  fetcher,
  store,
  queryScope,
  csvFileName,
  topSlot,
  sourceNameByCode,
}: DomainsTableProps) {
  const navigate = useNavigate();
  const tableRef = useRef<ServerTableHandle<SearchRow>>(null);
  const [selectedCount, setSelectedCount] = useState(0);
  const bulkMonitoringMutation = useBulkMonitoringCheckMutation();
  const currentUser = useCurrentUser();
  const canRunAhrefs = canFetchAhrefs(currentUser);

  const filters = store((s) => s.filters);
  const defaultFilters = store((s) => s.defaultFilters);
  const setFilters = store((s) => s.setFilters);
  const resetFilters = store((s) => s.resetFilters);

  const page = store((s) => s.page);
  const setPage = store((s) => s.setPage);

  const pageSize = store((s) => s.pageSize);
  const offset = store((s) => s.getOffset());

  const total = store((s) => s.total);
  const setTotal = store((s) => s.setTotal);
  const setInitialTotalOnce = store((s) => s.setInitialTotalOnce);

  const scrollTop = store((s) => s.scrollTop);
  const setScrollTop = store((s) => s.setScrollTop);

  const tableFetcher = useCallback((params: DomainsQuery) => fetcher(params), [fetcher]);
  const getItems = useCallback((data: DomainsListDataDto) => data.domains ?? [], []);
  const mapRows = useCallback((items: DomainsListItemDto[]) => domainsToSearchRows(items), []);

  const handleSortChanged = useCallback(
    (colId: string | undefined, sortOrder: "asc" | "desc" | undefined) => {
      const sort_by = colId ? (SORT_FIELDS[colId as keyof SearchRow] ?? undefined) : undefined;
      setFilters({ sort_by, sort_order: sortOrder as SortOrder | undefined });
    },
    [setFilters],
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

  const columnDefs = useMemo<ColDef<SearchRow>[]>(() => {
    const dateTimeCol = (
      field: keyof SearchRow & string,
      headerName: string,
      sortable = false,
    ): ColDef<SearchRow> => ({
      headerName,
      field,
      minWidth: 170,
      sortable,
      valueFormatter: (p) => fmtDateTime(p.value),
    });

    return [
      {
        headerName: "Domain",
        field: "domain",
        colId: "domain",
        minWidth: 220,
        flex: 2,
        sortable: true,
        filter: false,
        pinned: "left",
        lockPinned: true,
        cellRenderer: (p: ICellRendererParams<SearchRow>) => {
          const id = p.data?.id;
          return (
            <Link
              to={`/search/${id}`}
              state={domainDetailsNavState("search")}
              onClick={(e) => e.stopPropagation()}
              className="text-primary hover:underline font-medium"
            >
              {p.value ?? "-"}
            </Link>
          );
        },
      },

      { headerName: "TLD", field: "tld", colId: "tld", minWidth: 80, flex: 0, sortable: true },

      {
        headerName: "Status",
        field: "status",
        colId: "status",
        minWidth: 200,
        sortable: true,
        cellRenderer: (p: ICellRendererParams<SearchRow>) => <StatusPill value={p.value ?? "-"} />,
      },

      { headerName: "Source", field: "source", minWidth: 130, sortable: false },

      {
        headerName: "Auction",
        colId: "auction",
        minWidth: 150,
        maxWidth: 220,
        sortable: false,
        headerTooltip: "Active auction venues for this domain.",
        valueGetter: (p) => {
          if (!p.data?.found_on_auction) return "";
          return formatAuctionSourcesLabel(p.data.auction_sources, sourceNameByCode);
        },
        cellRenderer: (p: ICellRendererParams<SearchRow>) => {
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

      {
        headerName: "For sale",
        field: "for_sale",
        minWidth: 100,
        maxWidth: 110,
        sortable: false,
        cellRenderer: (p: ICellRendererParams<SearchRow>) => <BoolCell value={!!p.value} />,
        tooltipValueGetter: (p) => (p.value ? "For sale" : "Not for sale"),
      },

      {
        headerName: "Old content",
        field: "old_content",
        minWidth: 130,
        maxWidth: 145,
        sortable: false,
        cellRenderer: (p: ICellRendererParams<SearchRow>) => <BoolCell value={!!p.value} />,
        tooltipValueGetter: (p) => (p.value ? "Has old content" : "No"),
      },

      {
        headerName: "DR",
        field: "dr",
        colId: "dr",
        minWidth: 75,
        maxWidth: 90,
        sortable: true,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },
      {
        headerName: "Traffic",
        field: "traffic",
        colId: "traffic",
        minWidth: 95,
        sortable: true,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },
      {
        headerName: "Ref. domains",
        field: "referring_domains",
        minWidth: 120,
        sortable: false,
        type: "numericColumn",
        valueFormatter: (p) => fmtNumOrDash(p.value),
      },

      {
        headerName: "Whois",
        field: "whois_status",
        minWidth: 140,
        sortable: false,
        valueFormatter: (p) => formatWhoisStatus(p.value as string | null | undefined),
      },
      {
        headerName: "Expiry",
        field: "expiry_date",
        minWidth: 120,
        sortable: false,
        valueFormatter: (p) => fmtDate(p.value),
      },

      dateTimeCol("created_at", "Created", true),
      dateTimeCol("updated_at", "Updated", true),
      dateTimeCol("metrics_updated_at", "Metrics"),
    ];
  }, [sourceNameByCode]);

  const getRowClass = useCallback((p: RowClassParams<SearchRow>) => {
    if (p.data?.status === "pending_delete") return "ag-row-status-pending-delete";
    if (p.data?.status === "free") return "ag-row-status-free";
    if (p.data?.status === "server_hold") return "ag-row-status-server-hold";
    return undefined;
  }, []);

  return (
    <div className="flex h-full min-h-0 flex-col gap-3">
      {topSlot ? <div className="shrink-0">{topSlot}</div> : null}
      <div className="flex min-h-0 flex-1 flex-col">
        <ServerTable<SearchRow, DomainsQuery, DomainsListItemDto, DomainsListDataDto>
          ref={tableRef}
          fetcher={tableFetcher}
          getItems={getItems}
          mapRows={mapRows}
          defaultFilters={defaultFilters}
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
          filterFields={domainsFilterFields}
          searchKey="search"
          processSearch={(raw) => {
            const tlds = raw ? detectTldInput(raw) : null;
            if (tlds) return { search: undefined, tld: tlds.join(",") } as Partial<DomainsQuery>;
            return { search: raw, tld: undefined } as Partial<DomainsQuery>;
          }}
          debounceMs={250}
          columnDefs={columnDefs}
          defaultColDef={{ cellClass: "ag-cell-vcenter" }}
          headerHeight={48}
          rowHeight={43}
          rowClick={(row, e) => {
            const target = e.event?.target as HTMLElement | null;
            if (target?.closest("a,button,input,[role='button']")) return;
            navigate(`/search/${row.id}`, { state: domainDetailsNavState("search") });
          }}
          onResetFilters={() => {
            setPage(1);
            resetFilters();
          }}
          onSortChanged={handleSortChanged}
          getRowClass={getRowClass}
          csvFileName={csvFileName ?? "domains"}
          queryScope={queryScope}
          className="min-h-0 flex-1"
          enableRowSelection
          isRowSelectable={(row) => isMonitoringCheckableStatus(row.status)}
          getRowIdFromRow={(row) => String(row.id)}
          onRowSelectionCountChange={setSelectedCount}
          rightSlot={
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-sm text-muted-foreground whitespace-nowrap">
                Selected: {selectedCount}
              </span>
              <MetricsActionMenu
                canRunCommon
                onRunCommon={() => void runBulkMonitoringCheck()}
                commonPending={bulkMonitoringMutation.isPending}
                commonDisabled={selectedCount === 0}
                canRunAhrefs={canRunAhrefs}
                getAhrefsDomainIds={() =>
                  (tableRef.current?.getSelectedRows() ?? []).map((r) => r.id)
                }
                ahrefsDisabled={selectedCount === 0}
                triggerDisabled={selectedCount === 0}
                onAhrefsSettled={() => {
                  tableRef.current?.clearSelection();
                  tableRef.current?.reload();
                  setSelectedCount(0);
                }}
              />
            </div>
          }
        />
      </div>
    </div>
  );
}
