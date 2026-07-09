import { useCallback, useMemo, useRef } from "react";
import type { ColDef, ICellRendererParams } from "ag-grid-community";
import { useNavigate } from "react-router-dom";

import { isSuperAdmin, useCurrentUser } from "@/entities/auth";
import {
  UPLOAD_MODE_LABEL,
  UploadStatusBadge,
  fmtUploadDuration,
  getDomainUploads,
  type DomainUploadListItem,
  type DomainUploadsListDto,
  type DomainUploadsListQuery,
} from "@/entities/domain-upload";
import { useUsersQuery } from "@/features/users/model/queries";
import { ServerTable, type ServerTableHandle } from "@/shared/ui/server-table/server-table";
import { fmtDateTime, fmtRelative } from "@/shared/lib/format/date";
import { fmtNumber } from "@/shared/lib/format/number";
import type { FiltersState } from "@/shared/ui/table-filters/types";
import "@/shared/lib/ag-grid/register-modules";

type Row = DomainUploadListItem;

function SummaryCell({ row }: { row: Row }) {
  const s = row.summary;
  return (
    <div className="flex items-center gap-2 text-[12.5px] tabular-nums">
      <span title="New" className="text-emerald-700">
        +{fmtNumber(s.new)}
      </span>
      <span className="text-muted-foreground">·</span>
      <span title="Updated" className="text-sky-700">
        ↑{fmtNumber(s.updated)}
      </span>
      <span className="text-muted-foreground">·</span>
      <span title="Unchanged" className="text-slate-600">
        ={fmtNumber(s.duplicate_no_changes)}
      </span>
      <span className="text-muted-foreground">·</span>
      <span title="Errors" className={s.error_count > 0 ? "text-red-700" : "text-muted-foreground"}>
        ⚠{fmtNumber(s.error_count)}
      </span>
    </div>
  );
}

type Props = {
  query: DomainUploadsListQuery;
  page: number;
  pageSize: number;
  total: number;
  setPage: (page: number) => void;
  setTotal: (total: number) => void;
};

export function UploadHistoryTable({ query, page, pageSize, total, setPage, setTotal }: Props) {
  const navigate = useNavigate();
  const tableRef = useRef<ServerTableHandle<Row>>(null);
  const user = useCurrentUser();
  const isSuper = isSuperAdmin(user);

  const usersQuery = useUsersQuery({}, { enabled: isSuper });
  const userEmailById = useMemo(() => {
    const map = new Map<number, string>();
    (usersQuery.data ?? []).forEach((u) => map.set(u.id, u.email));
    return map;
  }, [usersQuery.data]);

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
      const merged: DomainUploadsListQuery = {
        ...query,
        limit: params.limit ?? pageSize,
        offset: params.offset ?? offset,
        page: undefined,
      };
      return getDomainUploads(merged);
    },
    [query, pageSize, offset],
  );

  const getItems = useCallback((data: DomainUploadsListDto) => data.items ?? [], []);
  const mapRows = useCallback((items: DomainUploadListItem[]) => items, []);

  const columnDefs = useMemo<ColDef<Row>[]>(() => {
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

    const cols: ColDef<Row>[] = [
      {
        headerName: "Created",
        field: "created_at",
        width: 160,
        minWidth: 140,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<Row>) => (
          <span
            className="text-sm leading-tight text-muted-foreground tabular-nums whitespace-nowrap"
            title={fmtDateTime(p.value as string)}
          >
            {fmtRelative(p.value as string)}
          </span>
        ),
      },
      {
        headerName: "Status",
        field: "status",
        width: 130,
        minWidth: 110,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<Row>) => {
          const row = p.data;
          if (!row) return null;
          return <UploadStatusBadge status={row.status} />;
        },
      },
      {
        headerName: "Mode",
        field: "processing_mode",
        width: 90,
        minWidth: 70,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<Row>) => (
          <span className="text-[12.5px] font-mono text-muted-foreground">
            {UPLOAD_MODE_LABEL[p.value as "sync" | "async"] ?? String(p.value)}
          </span>
        ),
      },
      {
        headerName: "Files",
        field: "summary",
        width: 100,
        minWidth: 80,
        sortable: false,
        headerClass: "ag-right-aligned-header",
        cellStyle: right,
        cellRenderer: (p: ICellRendererParams<Row>) => {
          const row = p.data;
          if (!row) return null;
          const s = row.summary;
          return (
            <span className="tabular-nums text-[13px]" title="processed/total">
              {fmtNumber(s.processed_files)}
              <span className="text-muted-foreground">/{fmtNumber(s.total_files)}</span>
            </span>
          );
        },
      },
      {
        headerName: "Summary",
        field: "summary",
        flex: 2,
        minWidth: 220,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<Row>) => {
          const row = p.data;
          if (!row) return null;
          return <SummaryCell row={row} />;
        },
      },
      {
        headerName: "Duration",
        field: "finished_at",
        width: 110,
        minWidth: 90,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<Row>) => {
          const row = p.data;
          if (!row) return <span className="text-muted-foreground">—</span>;
          return (
            <span className="text-[12.5px] text-muted-foreground tabular-nums">
              {fmtUploadDuration(row.created_at, row.finished_at)}
            </span>
          );
        },
      },
    ];

    if (isSuper) {
      cols.push({
        headerName: "User",
        field: "user_id",
        width: 200,
        minWidth: 140,
        sortable: false,
        cellStyle: left,
        cellRenderer: (p: ICellRendererParams<Row>) => {
          const row = p.data;
          if (!row) return null;
          const email = userEmailById.get(row.user_id);
          return (
            <span
              className="text-[12.5px] truncate block max-w-full"
              title={email ? `${email} (#${row.user_id})` : `#${row.user_id}`}
            >
              {email ?? `#${row.user_id}`}
            </span>
          );
        },
      });
    }

    return cols;
  }, [isSuper, userEmailById]);

  const titleLeftSlot = (
    <div className="flex flex-1 items-center gap-2 text-sm">
      <span className="font-semibold tabular-nums">
        {new Intl.NumberFormat("en-US").format(total)}
      </span>
      <span className="text-muted-foreground">{total === 1 ? "upload" : "uploads"}</span>
    </div>
  );

  return (
    <ServerTable<Row, FiltersState, DomainUploadListItem, DomainUploadsListDto>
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
      queryScope="domain-uploads"
      className="flex-1 min-h-0 overflow-hidden"
      columnDefs={columnDefs}
      defaultColDef={{ cellClass: "ag-cell-vcenter" }}
      headerHeight={40}
      rowHeight={48}
      getRowIdFromRow={(row) => String(row.id)}
      titleLeftSlot={titleLeftSlot}
      rowClick={(row, e) => {
        const target = e.event?.target as HTMLElement | null;
        if (target?.closest("a,button,input,[role='button']")) return;
        navigate(`/download/history/${row.id}`);
      }}
    />
  );
}
