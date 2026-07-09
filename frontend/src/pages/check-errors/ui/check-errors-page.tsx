import { useEffect, useState } from "react";

import { useCheckErrorsSummaryQuery } from "@/features/check-errors";
import { CheckErrorsHeader } from "@/widgets/check-errors-header/ui/check-errors-header";
import { CheckErrorsFiltersBar } from "@/widgets/check-errors-filters-bar/ui/check-errors-filters-bar";
import { CheckErrorsTable } from "@/widgets/check-errors-table/ui/check-errors-table";
import { CheckErrorDetailDrawer } from "@/widgets/check-error-detail-drawer/ui/check-error-detail-drawer";
import { PAGE_SIZE, useCheckErrorsParams } from "@/pages/check-errors/lib/use-check-errors-params";

const FILTERS_COLLAPSED_KEY = "check-errors.filters.collapsed";

export default function CheckErrorsPage() {
  const { params, listQuery, summaryQuery, setPage, setId, applyFilters, resetFilters } =
    useCheckErrorsParams();

  const summary = useCheckErrorsSummaryQuery(summaryQuery);

  const [total, setTotal] = useState(0);

  const [filtersCollapsed, setFiltersCollapsed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(FILTERS_COLLAPSED_KEY) === "1";
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(FILTERS_COLLAPSED_KEY, filtersCollapsed ? "1" : "0");
  }, [filtersCollapsed]);

  return (
    <div className="grid h-full min-h-0 min-w-0 grid-rows-[auto_auto_1fr] gap-3 overflow-x-hidden">
      <CheckErrorsHeader summary={summary.data} isLoading={summary.isPending} />

      <CheckErrorsFiltersBar
        params={params}
        applyFilters={applyFilters}
        resetFilters={resetFilters}
        collapsed={filtersCollapsed}
        onToggleCollapsed={() => setFiltersCollapsed((s) => !s)}
      />

      <CheckErrorsTable
        query={listQuery}
        page={params.page}
        pageSize={PAGE_SIZE}
        total={total}
        setPage={setPage}
        setTotal={setTotal}
        onRowClick={(id) => setId(id)}
      />

      <CheckErrorDetailDrawer errorId={params.id} onClose={() => setId(null)} />
    </div>
  );
}
