import { useCallback, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Loader2 } from "lucide-react";

import type { AuctionRunStatus } from "@/entities/auction/model/types";
import { auctionRunStatusMeta } from "@/entities/auction/lib/status-meta";
import { fmtDateTime } from "@/shared/lib/format/date";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Input } from "@/shared/ui/kit/input";
import { Label } from "@/shared/ui/kit/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";
import { Loader } from "@/shared/ui/loader/loader";
import { useAuctionRunsQuery, useAuctionSourcesQuery } from "@/features/auction/model/queries";

const LIMIT = 50;

const RUN_STATUSES: { label: string; value: AuctionRunStatus }[] = [
  { label: "Running", value: "running" },
  { label: "Success", value: "success" },
  { label: "Partial", value: "partial_success" },
  { label: "Error", value: "error" },
];

function formatCount(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return "—";
  return new Intl.NumberFormat("en-US").format(v);
}

function runDuration(started: string, finished: string | null, status: AuctionRunStatus): string {
  if (status === "running" || !finished) return "—";
  const a = new Date(started).getTime();
  const b = new Date(finished).getTime();
  if (!Number.isFinite(a) || !Number.isFinite(b) || b < a) return "—";
  const sec = Math.floor((b - a) / 1000);
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

export default function AuctionRunsPage() {
  const [searchParams] = useSearchParams();
  return <AuctionRunsPageInner key={searchParams.toString()} />;
}

function AuctionRunsPageInner() {
  const [searchParams, setSearchParams] = useSearchParams();

  const sourcesQuery = useAuctionSourcesQuery();

  const sourceList = useMemo(() => {
    const rows = sourcesQuery.data?.items ?? [];
    return rows.map((r) => ({ code: r.source, name: r.name }));
  }, [sourcesQuery.data]);

  const [source, setSource] = useState(() => searchParams.get("source") ?? "");
  const [status, setStatus] = useState(() => searchParams.get("status") ?? "");
  const [dateFrom, setDateFrom] = useState(() => searchParams.get("date_from") ?? "");
  const [dateTo, setDateTo] = useState(() => searchParams.get("date_to") ?? "");
  const [offset, setOffset] = useState(0);

  const commitParams = useCallback(() => {
    const next = new URLSearchParams();
    if (source) next.set("source", source);
    if (status) next.set("status", status);
    if (dateFrom) next.set("date_from", dateFrom);
    if (dateTo) next.set("date_to", dateTo);
    setSearchParams(next, { replace: true });
  }, [source, status, dateFrom, dateTo, setSearchParams]);

  const queryArgs = useMemo(
    () => ({
      source: source || undefined,
      status: status || undefined,
      date_from: dateFrom || undefined,
      date_to: dateTo || undefined,
      limit: LIMIT,
      offset,
    }),
    [source, status, dateFrom, dateTo, offset],
  );

  const runsQuery = useAuctionRunsQuery(queryArgs);

  const items = runsQuery.data?.items ?? [];
  const total = runsQuery.data?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / LIMIT));
  const page = Math.floor(offset / LIMIT) + 1;

  const applyFilters = () => {
    setOffset(0);
    commitParams();
  };

  const statusSelectValue = status || "__all__";
  const sourceSelectValue = source || "__all__";

  return (
    <div className="flex flex-col gap-4 min-h-0 overflow-hidden flex-1">
      <Card className="shrink-0 py-4">
        <CardContent className="flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <Label>Source</Label>
              <Select
                value={sourceSelectValue}
                onValueChange={(v) => setSource(v === "__all__" ? "" : v)}
              >
                <SelectTrigger className="w-full min-w-0 md:max-w-[240px]" size="sm">
                  <SelectValue placeholder="All sources" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__all__">All sources</SelectItem>
                  {sourceList.map((s) => (
                    <SelectItem key={s.code} value={s.code}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select
                value={statusSelectValue}
                onValueChange={(v) => setStatus(v === "__all__" ? "" : v)}
              >
                <SelectTrigger className="w-full min-w-0 md:max-w-[200px]" size="sm">
                  <SelectValue placeholder="All statuses" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__all__">All statuses</SelectItem>
                  {RUN_STATUSES.map((s) => (
                    <SelectItem key={s.value} value={s.value}>
                      {s.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="ar-from">Date from (RFC3339)</Label>
              <Input
                id="ar-from"
                placeholder="2026-05-07T00:00:00Z"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ar-to">Date to</Label>
              <Input
                id="ar-to"
                placeholder="2026-05-08T23:59:59Z"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="w-fit"
            onClick={applyFilters}
          >
            Apply filters
          </Button>
        </CardContent>
      </Card>

      <Card className="min-h-0 flex-1 py-0 gap-0 overflow-hidden flex flex-col">
        <CardContent className="h-full min-h-0 p-0 flex flex-col">
          {runsQuery.isLoading ? (
            <div className="flex flex-1 justify-center items-center p-8">
              <Loader />
            </div>
          ) : runsQuery.isError ? (
            <div className="p-4 text-destructive text-sm">{getErrorMessage(runsQuery.error)}</div>
          ) : (
            <>
              <div className="h-full min-h-0 overflow-auto rounded-xl flex-1">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="px-3">Source</TableHead>
                      <TableHead className="px-3">Status</TableHead>
                      <TableHead className="px-3">Started</TableHead>
                      <TableHead className="px-3">Finished</TableHead>
                      <TableHead className="px-3">Duration</TableHead>
                      <TableHead className="px-3">Fetched / Norm / Match / Skip</TableHead>
                      <TableHead className="px-3">Cr / Up / End</TableHead>
                      <TableHead className="px-3">Errors</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody className="border-t">
                    {items.map((row) => {
                      const badge = auctionRunStatusMeta(row.status);
                      const duration = runDuration(row.started_at, row.finished_at, row.status);
                      return (
                        <TableRow key={row.id}>
                          <TableCell className="px-3 py-2 text-xs font-medium">
                            {row.source}
                          </TableCell>
                          <TableCell className="px-3 py-2">
                            <span className={`${badge.className} inline-flex items-center gap-1`}>
                              {row.status === "running" ? (
                                <Loader2 className="h-3 w-3 animate-spin shrink-0" aria-hidden />
                              ) : null}
                              {badge.label}
                            </span>
                          </TableCell>
                          <TableCell className="px-3 py-2 text-xs whitespace-nowrap">
                            {fmtDateTime(row.started_at)}
                          </TableCell>
                          <TableCell className="px-3 py-2 text-xs whitespace-nowrap">
                            {row.finished_at ? fmtDateTime(row.finished_at) : "—"}
                          </TableCell>
                          <TableCell className="px-3 py-2 text-xs">{duration}</TableCell>
                          <TableCell className="px-3 py-2 text-xs whitespace-nowrap">
                            {`${formatCount(row.fetched_count)} / ${formatCount(row.normalized_count)} / ${formatCount(row.matched_count)} / ${formatCount(row.skipped_not_in_database_count)}`}
                          </TableCell>
                          <TableCell className="px-3 py-2 text-xs whitespace-nowrap">
                            {`${formatCount(row.created_items_count)} / ${formatCount(row.updated_items_count)} / ${formatCount(row.ended_items_count)}`}
                          </TableCell>
                          <TableCell
                            className="px-3 py-2 text-xs"
                            title={row.error_message ?? undefined}
                          >
                            {formatCount(row.error_count)}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              <div className="flex flex-wrap shrink-0 items-center justify-between gap-2 px-4 py-3 border-t bg-muted/20">
                <span className="text-sm text-muted-foreground">
                  Total {total} — page {page} / {totalPages}
                </span>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={offset === 0 || runsQuery.isFetching}
                    onClick={() => setOffset(Math.max(0, offset - LIMIT))}
                  >
                    Prev
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={offset + LIMIT >= total || runsQuery.isFetching}
                    onClick={() => setOffset(offset + LIMIT)}
                  >
                    Next
                  </Button>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
