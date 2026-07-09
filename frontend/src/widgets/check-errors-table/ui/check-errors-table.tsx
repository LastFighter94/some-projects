import { useCallback, useMemo, useRef } from "react";
import type { ColDef, ICellRendererParams } from "ag-grid-community";
import { CheckCircle2, MinusCircle } from "lucide-react";
import { Link } from "react-router-dom";

import {
  CHECK_TYPE_LABEL,
  CheckTypeBadge,
  ERROR_TYPE_LABEL,
  ErrorTypeBadge,
  fmtSourceLabel,
  getCheckErrors,
  type CheckErrorListItemDto,
  type CheckErrorsListDto,
  type CheckErrorsListQuery,
  type CheckType,
  type ErrorType,
} from "@/entities/check-error";
import { ServerTable, type ServerTableHandle } from "@/shared/ui/server-table/server-table";
import { fmtDateTime, fmtRelative } from "@/shared/lib/format/date";
import { domainDetailsNavState } from "@/shared/lib/domain-details-location";
import { cn } from "@/shared/lib/utils";
import "@/shared/lib/ag-grid/register-modules";
import type { FiltersState } from "@/shared/ui/table-filters/types";

type CheckErrorRow = CheckErrorListItemDto;

function isCheckType(value: string): value is CheckType {
  return value in CHECK_TYPE_LABEL;
}

function isErrorType(value: string): value is ErrorType {
  return value in ERROR_TYPE_LABEL;
}

function cleanDomain(value: string | null | undefined): string {
  if (!value) return "—";
  return value.replace(/\.+$/, "") || "—";
}

function HttpStatusPill({ status }: { status: number | null | undefined }) {
  if (status == null) return <span className="text-muted-foreground/50">—</span>;
  const tone =
    status >= 500
      ? "bg-red-50 text-red-700 ring-red-600/15"
      : status >= 400
        ? "bg-amber-50 text-amber-800 ring-amber-700/15"
        : "bg-slate-100 text-slate-700 ring-slate-500/20";
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center rounded-md px-1.5 text-[11.5px] font-semibold tabular-nums leading-none ring-1 ring-inset",
        tone,
      )}
    >
      {status}
    </span>
  );
}

type Props = {
  query: CheckErrorsListQuery;
  page: number;
  pageSize: number;
  total: number;
  setPage: (page: number) => void;
  setTotal: (total: number) => void;
  onRowClick: (id: number) => void;
};

export function CheckErrorsTable({
  query,
  page,
  pageSize,
  total,
  setPage,
  setTotal,
  onRowClick,
}: Props) {
  const tableRef = useRef<ServerTableHandle<CheckErrorRow>>(null);

  const filters = useMemo<FiltersState>(() => {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(query)) {
      if (k === "page" || k === "limit" || k === "offset") continue;
      out[k] = v;
    }
    return out;
  }, [query]);

  const setFilters = useCallback(() => {
    /* фильтры управляются URL, ServerTable их не меняет */
  }, []);

  const offset = (page - 1) * pageSize;

  const fetcher = useCallback(
    (params: FiltersState & Partial<{ limit: number; offset: number }>) => {
      const merged: CheckErrorsListQuery = {
        ...query,
        limit: params.limit ?? pageSize,
        offset: params.offset ?? offset,
        page: undefined,
      };
      return getCheckErrors(merged);
    },
    [query, pageSize, offset],
  );

  const getItems = useCallback((data: CheckErrorsListDto) => data.items ?? [], []);
  const mapRows = useCallback((items: CheckErrorListItemDto[]) => items, []);

  const columnDefs = useMemo<ColDef<CheckErrorRow>[]>(() => {
    const left = {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-start",
      overflow: "hidden",
      minWidth: 0,
    };
    const right = {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      overflow: "hidden",
      minWidth: 0,
    };
    const center = {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
      minWidth: 0,
    };

    return [
      {
        headerName: "When",
        field: "created_at",
        width: 154,
        minWidth: 140,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<CheckErrorRow>) => (
          <span
            className="text-sm leading-tight text-muted-foreground tabular-nums whitespace-nowrap"
            title={fmtDateTime(p.value as string)}
          >
            {fmtRelative(p.value as string)}
          </span>
        ),
      },
      {
        headerName: "Domain",
        field: "domain_name",
        minWidth: 120,
        flex: 2,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<CheckErrorRow>) => {
          const row = p.data;
          if (!row) return null;
          const label = cleanDomain(row.domain_name);
          if (row.domain_id != null) {
            return (
              <div className="min-w-0 w-full overflow-hidden">
                <Link
                  to={`/search/${row.domain_id}`}
                  state={domainDetailsNavState("dropcatch")}
                  onClick={(e) => e.stopPropagation()}
                  className="text-primary hover:underline font-medium text-[13px] truncate block"
                  title={label}
                >
                  {label}
                </Link>
              </div>
            );
          }
          return (
            <div className="min-w-0 w-full overflow-hidden">
              <span className="font-medium text-[13px] truncate block" title={label}>
                {label}
              </span>
            </div>
          );
        },
      },
      {
        headerName: "Check",
        field: "check_type",
        width: 130,
        minWidth: 110,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<CheckErrorRow>) => {
          const v = p.value as string;
          return isCheckType(v) ? (
            <CheckTypeBadge checkType={v} />
          ) : (
            <span className="text-xs text-muted-foreground">{v}</span>
          );
        },
      },
      {
        headerName: "Source",
        field: "source",
        width: 116,
        minWidth: 72,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<CheckErrorRow>) => {
          const raw = p.value as string | null | undefined;
          const label = fmtSourceLabel(raw);
          return (
            <div className="min-w-0 w-full overflow-hidden" title={raw ?? undefined}>
              <span className="block truncate font-mono text-[11.5px] text-muted-foreground tracking-tight">
                {label}
              </span>
            </div>
          );
        },
      },
      {
        headerName: "Error",
        field: "error_type",
        width: 150,
        minWidth: 130,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<CheckErrorRow>) => {
          const v = p.value as string;
          return isErrorType(v) ? (
            <ErrorTypeBadge errorType={v} />
          ) : (
            <span className="text-xs text-muted-foreground">{v}</span>
          );
        },
      },
      {
        headerName: "HTTP",
        field: "http_status",
        width: 80,
        minWidth: 70,
        sortable: false,
        headerClass: "ag-right-aligned-header",
        cellStyle: right,
        cellRenderer: (p: ICellRendererParams<CheckErrorRow>) => (
          <HttpStatusPill status={p.value as number | null | undefined} />
        ),
      },
      {
        headerName: "Message",
        field: "error_message",
        minWidth: 100,
        flex: 8,
        sortable: false,
        tooltipField: "error_message",
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<CheckErrorRow>) => {
          const text = String(p.value ?? "");
          return (
            <div className="flex h-full w-full min-h-0 min-w-0 items-center overflow-hidden pr-1">
              <span
                className="min-w-0 flex-1 truncate text-[12.5px] leading-snug text-foreground/75"
                title={text}
              >
                {text}
              </span>
            </div>
          );
        },
      },
      {
        headerName: "",
        field: "is_resolved",
        width: 50,
        minWidth: 44,
        sortable: false,
        headerClass: "ag-center-aligned-header",
        cellStyle: center,
        cellRenderer: (p: ICellRendererParams<CheckErrorRow>) =>
          p.value ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-label="Resolved" />
          ) : (
            <MinusCircle className="h-4 w-4 text-muted-foreground/30" aria-label="Unresolved" />
          ),
      },
    ];
  }, []);

  const titleLeftSlot = (
    <div className="flex flex-1 items-center gap-2 text-sm">
      <span className="font-semibold tabular-nums">
        {new Intl.NumberFormat("en-US").format(total)}
      </span>
      <span className="text-muted-foreground">{total === 1 ? "error" : "errors"} found</span>
    </div>
  );

  return (
    <ServerTable<CheckErrorRow, FiltersState, CheckErrorListItemDto, CheckErrorsListDto>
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
      hideSearch
      hideFilters
      queryScope="check-errors"
      className="check-errors-grid min-w-0 overflow-hidden"
      columnDefs={columnDefs}
      defaultColDef={{ cellClass: "ag-cell-vcenter" }}
      headerHeight={40}
      rowHeight={48}
      getRowIdFromRow={(row) => String(row.id)}
      titleLeftSlot={titleLeftSlot}
      rowClick={(row, e) => {
        const target = e.event?.target as HTMLElement | null;
        if (target?.closest("a,button,input,[role='button']")) return;
        onRowClick(row.id);
      }}
      getRowClass={(p) =>
        p.data?.is_resolved ? "ag-row-check-error-resolved" : "ag-row-check-error"
      }
    />
  );
}
