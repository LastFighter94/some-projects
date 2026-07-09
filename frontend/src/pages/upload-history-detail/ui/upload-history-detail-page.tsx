import { useState, useCallback, useMemo } from "react";
import { ChevronLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import {
  useDomainUploadDetailQuery,
  useDomainUploadIntersectionsQuery,
  useDomainUploadStatusPolling,
} from "@/features/domain-uploads";
import {
  INTERSECTIONS_PAGE_SIZE,
  type DomainUploadIntersectionsQuery,
} from "@/entities/domain-upload";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";
import { cn } from "@/shared/lib/utils";
import { UploadHistoryCard } from "@/widgets/upload-history-card/ui/upload-history-card";
import { UploadHistoryItemsFiltersBar } from "@/widgets/upload-history-items/ui/upload-history-items-filters-bar";
import { UploadHistoryItemsTable } from "@/widgets/upload-history-items/ui/upload-history-items-table";
import { UploadDbIntersectionsFiltersBar } from "@/widgets/upload-history-items/ui/upload-db-intersections-filters-bar";
import {
  DEFAULT_DB_INTERSECTIONS_FILTERS,
  type DbIntersectionsFilters,
} from "@/widgets/upload-history-items/lib/upload-db-intersections-types";
import { UploadDbIntersectionsTable } from "@/widgets/upload-history-items/ui/upload-db-intersections-table";

import { useUploadItemsParams } from "@/pages/upload-history-detail/lib/use-upload-items-params";

type Tab = "results" | "intersections";

function parseUploadId(raw: string | undefined): number | null {
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export default function UploadHistoryDetailPage() {
  const navigate = useNavigate();
  const routeParams = useParams<{ id: string }>();
  const uploadId = parseUploadId(routeParams.id);

  const detailQuery = useDomainUploadDetailQuery(uploadId);
  const detail = detailQuery.data;

  // Polling статуса для async-загрузок (и для свежесозданных sync, где detail ещё не на бэке).
  const statusQuery = useDomainUploadStatusPolling(uploadId, {
    enabled: detail?.status === "processing" || detail == null,
  });

  const { params, itemsQuery, setPage, applyFilters, resetFilters } = useUploadItemsParams();
  const [tab, setTab] = useState<Tab>("results");

  const [intersectionsFilters, setIntersectionsFilters] = useState<DbIntersectionsFilters>(
    DEFAULT_DB_INTERSECTIONS_FILTERS,
  );
  const [intersectionsPage, setIntersectionsPage] = useState(1);

  const handleIntersectionsApply = useCallback((filters: DbIntersectionsFilters) => {
    setIntersectionsFilters(filters);
    setIntersectionsPage(1);
  }, []);

  const handleIntersectionsReset = useCallback(() => {
    setIntersectionsFilters(DEFAULT_DB_INTERSECTIONS_FILTERS);
    setIntersectionsPage(1);
  }, []);

  const intersectionsQueryParams = useMemo<DomainUploadIntersectionsQuery>(() => {
    const q: DomainUploadIntersectionsQuery = {
      page: intersectionsPage,
      limit: INTERSECTIONS_PAGE_SIZE,
    };
    if (intersectionsFilters.search) q.search = intersectionsFilters.search;
    if (intersectionsFilters.status) q.status = intersectionsFilters.status;
    if (intersectionsFilters.for_sale) q.for_sale = intersectionsFilters.for_sale === "true";
    if (intersectionsFilters.found_on_auction)
      q.found_on_auction = intersectionsFilters.found_on_auction === "true";
    return q;
  }, [intersectionsPage, intersectionsFilters]);

  const intersectionsQuery = useDomainUploadIntersectionsQuery(uploadId, intersectionsQueryParams, {
    enabled: tab === "intersections",
  });

  if (uploadId == null) {
    return (
      <div className="flex w-full min-w-0 max-w-full flex-col gap-4 min-h-[50vh]">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 -ml-2"
            aria-label="Back"
            onClick={() => navigate("/download/history")}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Text size="xl" weight="semibold">
            Upload not found
          </Text>
        </div>
        <Card>
          <CardContent className="py-6 text-sm text-muted-foreground">
            Invalid upload id in URL.
          </CardContent>
        </Card>
      </div>
    );
  }

  if (detailQuery.isPending) {
    return (
      <div className="flex min-h-[50vh] w-full min-w-0 max-w-full items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (detailQuery.error || !detail) {
    return (
      <div className="flex w-full min-w-0 max-w-full flex-col gap-4 min-h-[50vh]">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-9 w-9 -ml-2"
            aria-label="Back"
            onClick={() => navigate("/download/history")}
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Text size="xl" weight="semibold">
            Upload #{uploadId}
          </Text>
        </div>
        <Card>
          <CardContent className="py-6 text-sm text-muted-foreground">
            Failed to load upload. It may have been deleted or you don't have access.
          </CardContent>
        </Card>
      </div>
    );
  }

  const isProcessing = (statusQuery.data?.status ?? detail.status) === "processing";

  return (
    <div className="flex min-w-0 w-full max-w-full flex-col gap-3 pr-1 pb-2">
      <UploadHistoryCard
        detail={detail}
        liveStatus={statusQuery.data}
        isRefetching={detailQuery.isFetching || statusQuery.isFetching}
      />

      <Card className="flex flex-col py-3 gap-2">
        {/* Tabs */}
        <div className="flex items-center gap-0 border-b border-black/10 px-6">
          <button
            type="button"
            onClick={() => setTab("results")}
            className={cn(
              "pb-2 pt-1 text-sm font-medium border-b-2 mr-4 transition-colors",
              tab === "results"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            Domain results
          </button>
          {detail.files.some((f) => f.file_type === "linked_domains") && (
            <button
              type="button"
              onClick={() => setTab("intersections")}
              className={cn(
                "pb-2 pt-1 text-sm font-medium border-b-2 transition-colors",
                tab === "intersections"
                  ? "border-primary text-primary"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              Database Intersections
            </button>
          )}
        </div>

        {tab === "results" && (
          <>
            <UploadHistoryItemsFiltersBar
              params={params}
              files={detail.files}
              applyFilters={applyFilters}
              resetFilters={resetFilters}
            />

            {isProcessing && (detail.report == null || detail.report.domains.length === 0) ? (
              <CardContent className="py-6 text-sm text-muted-foreground">
                The upload is still processing. The report will appear once the worker is done.
              </CardContent>
            ) : (
              <CardContent className="px-6 p-0">
                <UploadHistoryItemsTable
                  uploadId={uploadId}
                  query={itemsQuery}
                  page={params.page}
                  setPage={setPage}
                />
              </CardContent>
            )}
          </>
        )}

        {tab === "intersections" && (
          <>
            <UploadDbIntersectionsFiltersBar
              onApply={handleIntersectionsApply}
              onReset={handleIntersectionsReset}
            />
            <CardContent className="px-6 p-0">
              <UploadDbIntersectionsTable
                items={intersectionsQuery.data?.items ?? []}
                total={intersectionsQuery.data?.total ?? 0}
                page={intersectionsPage}
                setPage={setIntersectionsPage}
                appliedFilters={intersectionsFilters}
                isLoading={intersectionsQuery.isPending || intersectionsQuery.isFetching}
              />
            </CardContent>
          </>
        )}
      </Card>
    </div>
  );
}
