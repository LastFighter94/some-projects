import { Button } from "@/shared/ui/kit/button";
import { Card } from "@/shared/ui/kit/card";
import { useCallback, useEffect, useMemo } from "react";
import type { ColDef, ICellRendererParams } from "ag-grid-community";

import "@/shared/lib/ag-grid/register-modules";
import { cn } from "@/shared/lib/utils";
import { MoreHorizontal } from "lucide-react";

import { ServerTable } from "@/shared/ui/server-table/server-table";
import { domainsFilterFields } from "@/entities/domain/model/filters.schema";
import { getDomains } from "@/entities/domain/model/upload.api";
import { detectTldInput } from "@/entities/domain/lib/detect-tld-input";
import { domainsToSearchRows, type SearchRow } from "@/entities/domain/model/mappers";
import type {
  DomainsListDataDto,
  DomainsListItemDto,
  DomainsQuery,
  DomainStatus,
} from "@/entities/domain/model/types";

import { StatusPill } from "@/shared/ui/status-pill/status-pill";
import { Link } from "react-router-dom";
import { fmtDateTime, toTimestamp } from "@/shared/lib/format/date";
import { domainDetailsNavState } from "@/shared/lib/domain-details-location";
import { useAggregationFiltersStore } from "@/pages/aggregation/model/aggregation-filters.store";

type TabKey = Extract<DomainStatus, "monitoring" | "blacklist">;

function ActionsCell() {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-md border bg-card",
        "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
      aria-label="More"
    >
      <MoreHorizontal className="h-4 w-4" />
    </button>
  );
}

export const AggregationTable = () => {
  const filters = useAggregationFiltersStore((s) => s.filters);
  const defaultFilters = useAggregationFiltersStore((s) => s.defaultFilters);

  const setFilters = useAggregationFiltersStore((s) => s.setFilters);
  const resetFilters = useAggregationFiltersStore((s) => s.resetFilters);

  const page = useAggregationFiltersStore((s) => s.page);
  const setPage = useAggregationFiltersStore((s) => s.setPage);

  const pageSize = useAggregationFiltersStore((s) => s.pageSize);
  const offset = useAggregationFiltersStore((s) => s.getOffset());

  const total = useAggregationFiltersStore((s) => s.total);
  const setTotal = useAggregationFiltersStore((s) => s.setTotal);

  const fetcher = useCallback((params: DomainsQuery) => getDomains(params), []);

  const getItems = useCallback((data: DomainsListDataDto) => data.domains ?? [], []);

  const mapRows = useCallback((items: DomainsListItemDto[]) => domainsToSearchRows(items), []);

  const activeTab: TabKey = filters.status?.includes("blacklist") ? "blacklist" : "monitoring";

  useEffect(() => {
    if (activeTab) {
      setFilters({ status: activeTab });
    }
  }, [activeTab, setFilters]);

  const columnDefs = useMemo<ColDef<SearchRow>[]>(() => {
    const dateTimeCol = (
      field: keyof SearchRow & string,
      headerName: string,
    ): ColDef<SearchRow> => ({
      headerName,
      field,
      minWidth: 210,
      sortable: true,
      valueFormatter: (p) => fmtDateTime(p.value),
      comparator: (a, b) => (toTimestamp(a) ?? -Infinity) - (toTimestamp(b) ?? -Infinity),
    });

    return [
      {
        headerName: "Domain",
        field: "domain",
        minWidth: 240,
        sortable: true,
        filter: false,
        cellRenderer: (p: ICellRendererParams<SearchRow>) => {
          const id = p.data?.id;

          return (
            <Link
              to={`/search/${id}`}
              state={domainDetailsNavState("search")}
              onClick={(e) => e.stopPropagation()}
              className="text-primary hover:underline"
            >
              {p.value ?? "-"}
            </Link>
          );
        },
      },

      { headerName: "TLD", field: "tld", minWidth: 120, sortable: true },

      {
        headerName: "Status",
        field: "status",
        minWidth: 200,
        sortable: true,
        cellRenderer: (p: ICellRendererParams<SearchRow>) => <StatusPill value={p.value ?? "-"} />,
      },

      { headerName: "Source", field: "source", minWidth: 160, sortable: true },

      {
        headerName: "For sale",
        field: "for_sale",
        minWidth: 100,
        sortable: true,
        valueFormatter: (p) => (p.value ? "Yes" : "No"),
      },

      {
        headerName: "Old content",
        field: "old_content",
        minWidth: 140,
        sortable: true,
        valueFormatter: (p) => (p.value ? "Yes" : "No"),
      },

      {
        headerName: "DR",
        field: "dr",
        minWidth: 90,
        sortable: true,
        valueFormatter: (p) => (p.value == null ? "—" : String(p.value)),
      },
      {
        headerName: "Traffic",
        field: "traffic",
        minWidth: 110,
        sortable: true,
        valueFormatter: (p) => (p.value == null ? "—" : String(p.value)),
      },
      {
        headerName: "Ref. domains",
        field: "referring_domains",
        minWidth: 140,
        sortable: true,
        valueFormatter: (p) => (p.value == null ? "—" : String(p.value)),
      },

      // даты
      dateTimeCol("created_at", "Created"),
      dateTimeCol("updated_at", "Updated"),
      dateTimeCol("metrics_updated_at", "Metrics: updated"),

      {
        headerName: "More",
        field: "id",
        width: 140,
        sortable: false,
        cellRenderer: () => <ActionsCell />,
      },
    ];
  }, []);

  const tabBtnClass = (key: TabKey) =>
    cn(
      "h-9 px-3 text-sm",
      activeTab === key
        ? "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
        : "text-muted-foreground hover:text-foreground",
    );

  return (
    <Card className="flex flex-col gap-[10.5px] h-full pb-0 border-1 border-black/25 bg-background">
      <div className="flex gap-[12px] pl-[15.5px]">
        <Button
          variant="ghost"
          className={tabBtnClass("monitoring")}
          onClick={() => {
            setPage(1);
            setFilters({ status: "monitoring" });
          }}
        >
          All domains
        </Button>

        <Button
          variant="ghost"
          className={tabBtnClass("blacklist")}
          onClick={() => {
            setPage(1);
            setFilters({ status: "blacklist" });
          }}
        >
          Domains from blacklist
        </Button>
      </div>
      <ServerTable<SearchRow, DomainsQuery, DomainsListItemDto, DomainsListDataDto>
        // data
        fetcher={fetcher}
        getItems={getItems}
        mapRows={mapRows}
        // state
        defaultFilters={defaultFilters}
        filters={filters}
        setFilters={setFilters}
        page={page}
        setPage={setPage}
        pageSize={pageSize}
        offset={offset}
        total={total}
        setTotal={setTotal}
        // ui
        filterFields={domainsFilterFields}
        searchKey="search"
        processSearch={(raw) => {
          const tlds = raw ? detectTldInput(raw) : null;
          if (tlds) return { search: undefined, tld: tlds.join(",") } as Partial<DomainsQuery>;
          return { search: raw, tld: undefined } as Partial<DomainsQuery>;
        }}
        debounceMs={250}
        queryScope="aggregation-domains"
        // ag
        columnDefs={columnDefs}
        defaultColDef={{ cellClass: "ag-cell-vcenter" }}
        headerHeight={48}
        rowHeight={43}
        onResetFilters={() => {
          setPage(1);
          resetFilters();
        }}
        isPaginationEnabled={false}
        className="border-0 rounded-t-none"
        headerClassName="border-0 rounded-t-none bg-[#FAFAFB]"
      />
    </Card>
  );
};
