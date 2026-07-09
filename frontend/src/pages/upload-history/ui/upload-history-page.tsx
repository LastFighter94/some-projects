import { useEffect, useState } from "react";
import { ChevronLeft, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/shared/ui/kit/button";
import { Text } from "@/shared/ui/typography/text";

import { UploadHistoryTable } from "@/widgets/upload-history-list/ui/upload-history-table";
import { UploadHistoryFiltersBar } from "@/widgets/upload-history-list/ui/upload-history-filters-bar";

import {
  PAGE_SIZE,
  useUploadHistoryParams,
} from "@/pages/upload-history/lib/use-upload-history-params";

const FILTERS_COLLAPSED_KEY = "upload-history.filters.collapsed";

export default function UploadHistoryPage() {
  const navigate = useNavigate();
  const { params, listQuery, setPage, applyFilters, resetFilters } = useUploadHistoryParams();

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
    <div className="flex h-full min-h-0 w-full min-w-0 flex-1 flex-col gap-3 overflow-x-hidden">
      <header className="shrink-0 flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-9 w-9 -ml-2 text-muted-foreground hover:text-foreground"
          aria-label="Back"
          onClick={() => navigate("/download")}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <div className="flex flex-col gap-1 flex-1">
          <Text size="xl" weight="semibold" className="leading-none tracking-tight">
            Upload history
          </Text>
          <Text size="sm" variant="secondary" className="leading-tight">
            Past Ahrefs Batch and Linked Domains uploads with statuses, progress, and reports.
          </Text>
        </div>
        <Button type="button" onClick={() => navigate("/download")}>
          <Upload className="h-4 w-4" />
          New upload
        </Button>
      </header>

      <div className="shrink-0">
        <UploadHistoryFiltersBar
          params={params}
          applyFilters={applyFilters}
          resetFilters={resetFilters}
          collapsed={filtersCollapsed}
          onToggleCollapsed={() => setFiltersCollapsed((s) => !s)}
        />
      </div>

      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        <UploadHistoryTable
          query={listQuery}
          page={params.page}
          pageSize={PAGE_SIZE}
          total={total}
          setPage={setPage}
          setTotal={setTotal}
        />
      </div>
    </div>
  );
}
