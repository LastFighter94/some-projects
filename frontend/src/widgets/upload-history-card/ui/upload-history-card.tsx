import { useQueryClient } from "@tanstack/react-query";
import { ChevronLeft, RefreshCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { isSuperAdmin, useCurrentUser } from "@/entities/auth";
import {
  UPLOAD_FILE_TYPE_LABEL,
  UploadFileStatusBadge,
  UploadStatusBadge,
  fmtUploadDuration,
  type DomainUploadDetail,
  type DomainUploadStatus,
} from "@/entities/domain-upload";
import { domainUploadsKeys } from "@/features/domain-uploads";
import { useUsersQuery } from "@/features/users/model/queries";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/kit/card";
import { fmtDateTime } from "@/shared/lib/format/date";
import { fmtNumber } from "@/shared/lib/format/number";
import { Text } from "@/shared/ui/typography/text";
import { cn } from "@/shared/lib/utils";

type Props = {
  detail: DomainUploadDetail;
  /** Опциональный snapshot из polling — может быть свежее, чем detail. */
  liveStatus?: DomainUploadStatus | undefined;
  isRefetching?: boolean;
};

function SummaryTile({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: "default" | "green" | "blue" | "slate" | "red";
}) {
  const toneClass =
    tone === "green"
      ? "text-emerald-700"
      : tone === "blue"
        ? "text-sky-700"
        : tone === "red"
          ? "text-red-700"
          : tone === "slate"
            ? "text-slate-700"
            : "text-foreground";
  return (
    <div className="rounded-md border p-3 bg-muted/30">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className={cn("text-lg font-semibold tabular-nums", toneClass)}>{fmtNumber(value)}</div>
    </div>
  );
}

export function UploadHistoryCard({ detail, liveStatus, isRefetching = false }: Props) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const user = useCurrentUser();
  const isSuper = isSuperAdmin(user);

  const usersQuery = useUsersQuery({}, { enabled: isSuper });
  const ownerEmail = (usersQuery.data ?? []).find((u) => u.id === detail.user_id)?.email ?? null;

  const isProcessing = (liveStatus?.status ?? detail.status) === "processing";
  const totalFiles = liveStatus?.progress.total_files ?? detail.progress.total_files;
  const processedFiles = liveStatus?.progress.processed_files ?? detail.progress.processed_files;
  const progressPct =
    totalFiles > 0 ? Math.min(100, Math.round((processedFiles / totalFiles) * 100)) : 0;

  const summary = liveStatus?.summary;
  const report = detail.report;

  const totalProcessed = summary?.total_processed ?? report?.total_processed ?? 0;
  const newCount = summary?.new ?? report?.new ?? 0;
  const updatedCount = summary?.updated ?? report?.updated ?? 0;
  const dupCount = summary?.duplicate_no_changes ?? report?.duplicate_no_changes ?? 0;
  const errorCount = summary?.error_count ?? 0;

  const handleRefresh = () => {
    void qc.invalidateQueries({ queryKey: domainUploadsKeys.detail(detail.id) });
    void qc.invalidateQueries({ queryKey: domainUploadsKeys.status(detail.id) });
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-9 w-9 -ml-2 text-muted-foreground hover:text-foreground"
          aria-label="Back"
          onClick={() => navigate("/download/history")}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <div className="flex flex-1 items-center gap-3">
          <Text size="xl" weight="semibold" className="leading-none">
            Upload #{detail.id}
          </Text>
          <UploadStatusBadge status={liveStatus?.status ?? detail.status} size="lg" />
          <span className="text-xs text-muted-foreground">
            {detail.processing_mode === "sync" ? "Sync mode" : "Async mode"}
          </span>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-9"
          onClick={handleRefresh}
          disabled={isRefetching}
        >
          <RefreshCcw
            className={cn(
              "h-4 w-4 mr-2",
              isRefetching && "animate-spin [animation-direction:reverse]",
            )}
          />
          Refresh
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span>
          Created:{" "}
          <span className="text-foreground tabular-nums">{fmtDateTime(detail.created_at)}</span>
        </span>
        {detail.finished_at ? (
          <span>
            Finished:{" "}
            <span className="text-foreground tabular-nums">{fmtDateTime(detail.finished_at)}</span>
          </span>
        ) : null}
        <span>
          Duration:{" "}
          <span className="text-foreground tabular-nums">
            {fmtUploadDuration(detail.created_at, detail.finished_at)}
          </span>
        </span>
        {isSuper ? (
          <span>
            User: <span className="text-foreground">{ownerEmail ?? `#${detail.user_id}`}</span>
          </span>
        ) : null}
      </div>

      {isProcessing ? (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base px-0">Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground tabular-nums">
              <span>
                {fmtNumber(processedFiles)} / {fmtNumber(totalFiles)} files processed
              </span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-amber-500 transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base px-0">{detail.message ?? "Upload summary"}</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <SummaryTile label="Processed" value={totalProcessed} />
          <SummaryTile label="New" value={newCount} tone="green" />
          <SummaryTile label="Updated" value={updatedCount} tone="blue" />
          <SummaryTile label="No changes" value={dupCount} tone="slate" />
          <SummaryTile label="Errors" value={errorCount} tone={errorCount > 0 ? "red" : "slate"} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base px-0">
            Files
            {detail.files.length > 0 ? (
              <span className="ml-1.5 font-normal text-muted-foreground tabular-nums">
                ({fmtNumber(detail.files.length)})
              </span>
            ) : null}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {detail.files.length === 0 ? (
            <div className="px-6 py-3 text-sm text-muted-foreground">No files</div>
          ) : (
            <div className="max-h-[14rem] min-h-0 overflow-y-auto overscroll-y-contain">
              <div className="divide-y">
                {detail.files.map((f) => (
                  <div key={f.id} className="flex flex-wrap items-center gap-2 px-6 py-2 text-sm">
                    <div className="flex min-w-0 flex-1 flex-col gap-0">
                      <span className="truncate font-medium" title={f.original_filename}>
                        {f.original_filename}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {UPLOAD_FILE_TYPE_LABEL[f.file_type] ?? f.file_type}
                        {f.rows_count != null ? ` · ${fmtNumber(f.rows_count)} rows` : ""}
                        {f.domains_count != null ? ` · ${fmtNumber(f.domains_count)} domains` : ""}
                      </span>
                      {f.error_message ? (
                        <span className="text-xs text-red-700">{f.error_message}</span>
                      ) : null}
                    </div>
                    <UploadFileStatusBadge status={f.status} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
