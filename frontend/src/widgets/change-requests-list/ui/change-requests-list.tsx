import { useState } from "react";
import { ArrowRight, Check, X } from "lucide-react";

import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import { Skeleton } from "@/shared/ui/kit/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";
import { cn } from "@/shared/lib/utils";
import { fmtDateTime } from "@/shared/lib/format/date";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { hasMinRole, useCurrentUser } from "@/entities/auth";
import type { ChangeRequest, ChangeRequestStatus } from "@/entities/change-requests";
import {
  useChangeRequestsQuery,
  usePendingChangeRequestsQuery,
} from "@/features/change-requests-admin/model/queries";
import {
  useApproveChangeRequestMutation,
  useCancelChangeRequestMutation,
  useRejectChangeRequestMutation,
} from "@/features/change-requests-admin/model/mutations";
import { formatChangeDiff, formatResourceLabel } from "../lib/format-diff";
import { RejectDialog } from "./reject-dialog";

type ViewKey = "pending" | "history";

type HistoryStatus = Extract<ChangeRequestStatus, "approved" | "rejected" | "canceled">;

const HISTORY_PAGE_SIZE = 50;

function StatusPill({ status }: { status: ChangeRequestStatus }) {
  const map: Record<ChangeRequestStatus, string> = {
    pending:
      "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700/40 dark:bg-amber-950/40 dark:text-amber-300",
    approved:
      "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700/40 dark:bg-emerald-950/40 dark:text-emerald-300",
    rejected:
      "border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-700/40 dark:bg-rose-950/40 dark:text-rose-300",
    canceled:
      "border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-700/40 dark:bg-slate-950/40 dark:text-slate-300",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium capitalize",
        map[status],
      )}
    >
      {status}
    </span>
  );
}

function DiffCell({ req }: { req: ChangeRequest }) {
  const diff = formatChangeDiff(req);
  if (!diff) {
    return <span className="text-xs text-muted-foreground">—</span>;
  }
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-muted-foreground">{diff.before}</span>
      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="font-medium">{diff.after}</span>
    </div>
  );
}

function RowSkeleton({ cols }: { cols: number }) {
  return (
    <TableRow>
      {Array.from({ length: cols }).map((_, i) => (
        <TableCell key={i} className="px-2 py-3">
          <Skeleton className="h-4 w-24" />
        </TableCell>
      ))}
    </TableRow>
  );
}

function ActionsCell({
  req,
  isAuthor,
  canDecide,
  approving,
  rejecting,
  canceling,
  onApprove,
  onReject,
  onCancel,
}: {
  req: ChangeRequest;
  isAuthor: boolean;
  canDecide: boolean;
  approving: boolean;
  rejecting: boolean;
  canceling: boolean;
  onApprove: (req: ChangeRequest) => void;
  onReject: (req: ChangeRequest) => void;
  onCancel: (req: ChangeRequest) => void;
}) {
  if (req.status !== "pending") return null;

  return (
    <div className="flex items-center justify-end gap-1.5">
      {canDecide && !isAuthor ? (
        <>
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={() => onApprove(req)}
            disabled={approving}
          >
            <Check className="h-3.5 w-3.5" />
            Approve
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onReject(req)}
            disabled={rejecting}
          >
            <X className="h-3.5 w-3.5" />
            Reject
          </Button>
        </>
      ) : null}
      {isAuthor ? (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => onCancel(req)}
          disabled={canceling}
        >
          Cancel
        </Button>
      ) : null}
    </div>
  );
}

export function ChangeRequestsList() {
  const user = useCurrentUser();
  const canDecide = hasMinRole(user, "team_admin");
  const currentUserId = user?.id ?? null;

  const [view, setView] = useState<ViewKey>("pending");
  const [historyStatus, setHistoryStatus] = useState<HistoryStatus>("approved");
  const [historyLimit, setHistoryLimit] = useState<number>(HISTORY_PAGE_SIZE);

  const pendingQuery = usePendingChangeRequestsQuery();
  const historyQuery = useChangeRequestsQuery({
    status: historyStatus,
    limit: historyLimit,
    offset: 0,
  });

  const approveMut = useApproveChangeRequestMutation();
  const rejectMut = useRejectChangeRequestMutation();
  const cancelMut = useCancelChangeRequestMutation();

  const [rejectTarget, setRejectTarget] = useState<ChangeRequest | null>(null);

  const handleApprove = (req: ChangeRequest) => {
    approveMut.mutate({ id: req.id });
  };

  const handleCancel = (req: ChangeRequest) => {
    if (!window.confirm("Cancel this change request?")) return;
    cancelMut.mutate({ id: req.id });
  };

  const handleRejectConfirm = (note: string) => {
    if (!rejectTarget) return;
    rejectMut.mutate(
      { id: rejectTarget.id, body: note ? { note } : undefined },
      {
        onSuccess: () => setRejectTarget(null),
      },
    );
  };

  const pendingItems = pendingQuery.data?.items ?? [];
  const historyItems = historyQuery.data?.items ?? [];
  const historyTotal = historyQuery.data?.total ?? 0;
  const hasMoreHistory = historyItems.length < historyTotal;

  const tabBtn = (key: ViewKey) =>
    cn(
      "h-9 px-3 text-sm",
      view === key
        ? "bg-primary text-primary-foreground hover:bg-primary/70 hover:text-primary-foreground"
        : "text-muted-foreground hover:text-foreground",
    );

  const pendingCount = pendingQuery.data?.total ?? pendingItems.length;

  return (
    <Card className="rounded-md overflow-hidden pt-0 gap-0">
      <div className="h-[45px] px-4 flex items-center justify-between bg-muted/40 border-b gap-2">
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" className={tabBtn("pending")} onClick={() => setView("pending")}>
            Pending
            {pendingCount > 0 ? (
              <span className="ml-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-100 px-1.5 text-xs font-semibold text-amber-700 dark:bg-amber-900/60 dark:text-amber-200">
                {pendingCount}
              </span>
            ) : null}
          </Button>
          <Button variant="ghost" className={tabBtn("history")} onClick={() => setView("history")}>
            History
          </Button>
        </div>

        {view === "history" ? (
          <Select
            value={historyStatus}
            onValueChange={(v) => {
              setHistoryStatus(v as HistoryStatus);
              setHistoryLimit(HISTORY_PAGE_SIZE);
            }}
          >
            <SelectTrigger size="sm" className="w-[150px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
              <SelectItem value="canceled">Canceled</SelectItem>
            </SelectContent>
          </Select>
        ) : null}
      </div>

      <CardContent className="p-0">
        <div className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="px-4">Resource</TableHead>
                <TableHead className="px-2">Change</TableHead>
                <TableHead className="px-2">Requested by</TableHead>
                {view === "history" ? (
                  <TableHead className="px-2">Decision</TableHead>
                ) : (
                  <TableHead className="px-2">Status</TableHead>
                )}
                <TableHead className="px-2 text-right" />
              </TableRow>
            </TableHeader>

            <TableBody className="border-t">
              {view === "pending" ? (
                pendingQuery.isPending ? (
                  Array.from({ length: 3 }).map((_, i) => <RowSkeleton key={i} cols={5} />)
                ) : pendingQuery.isError ? (
                  <TableRow>
                    <TableCell colSpan={5} className="px-4 py-6 text-sm text-destructive">
                      Failed to load: {getErrorMessage(pendingQuery.error)}
                    </TableCell>
                  </TableRow>
                ) : pendingItems.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="px-4 py-8 text-sm text-muted-foreground text-center"
                    >
                      No pending requests
                    </TableCell>
                  </TableRow>
                ) : (
                  pendingItems.map((req) => {
                    const isAuthor = currentUserId !== null && currentUserId === req.requested_by;
                    return (
                      <TableRow key={req.id}>
                        <TableCell className="px-4 py-3 text-sm font-medium">
                          {formatResourceLabel(req)}
                          <div className="text-xs text-muted-foreground font-normal">
                            #{req.id} · {req.action}
                          </div>
                        </TableCell>
                        <TableCell className="px-2 py-3">
                          <DiffCell req={req} />
                        </TableCell>
                        <TableCell className="px-2 py-3 text-sm">
                          {req.requested_by_email}
                          <div className="text-xs text-muted-foreground">
                            {fmtDateTime(req.requested_at)}
                          </div>
                        </TableCell>
                        <TableCell className="px-2 py-3">
                          <StatusPill status={req.status} />
                        </TableCell>
                        <TableCell className="px-2 py-2 text-right">
                          <ActionsCell
                            req={req}
                            isAuthor={isAuthor}
                            canDecide={canDecide}
                            approving={approveMut.isPending}
                            rejecting={rejectMut.isPending}
                            canceling={cancelMut.isPending}
                            onApprove={handleApprove}
                            onReject={(r) => setRejectTarget(r)}
                            onCancel={handleCancel}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })
                )
              ) : historyQuery.isPending ? (
                Array.from({ length: 3 }).map((_, i) => <RowSkeleton key={i} cols={5} />)
              ) : historyQuery.isError ? (
                <TableRow>
                  <TableCell colSpan={5} className="px-4 py-6 text-sm text-destructive">
                    Failed to load: {getErrorMessage(historyQuery.error)}
                  </TableCell>
                </TableRow>
              ) : historyItems.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="px-4 py-8 text-sm text-muted-foreground text-center"
                  >
                    No {historyStatus} requests
                  </TableCell>
                </TableRow>
              ) : (
                historyItems.map((req) => (
                  <TableRow key={req.id}>
                    <TableCell className="px-4 py-3 text-sm font-medium">
                      {formatResourceLabel(req)}
                      <div className="text-xs text-muted-foreground font-normal">
                        #{req.id} · {req.action}
                      </div>
                    </TableCell>
                    <TableCell className="px-2 py-3">
                      <DiffCell req={req} />
                    </TableCell>
                    <TableCell className="px-2 py-3 text-sm">
                      {req.requested_by_email}
                      <div className="text-xs text-muted-foreground">
                        {fmtDateTime(req.requested_at)}
                      </div>
                    </TableCell>
                    <TableCell className="px-2 py-3 text-sm">
                      <div className="flex flex-col gap-0.5">
                        <div className="flex items-center gap-2">
                          <StatusPill status={req.status} />
                          {req.decided_by_email ? <span>by {req.decided_by_email}</span> : null}
                        </div>
                        {req.decided_at ? (
                          <div className="text-xs text-muted-foreground">
                            {fmtDateTime(req.decided_at)}
                          </div>
                        ) : null}
                        {req.decision_note ? (
                          <div className="text-xs italic text-muted-foreground line-clamp-2 max-w-[320px]">
                            “{req.decision_note}”
                          </div>
                        ) : null}
                        {req.status === "approved" && req.error_message ? (
                          <div className="text-xs text-destructive">
                            Apply error: {req.error_message}
                          </div>
                        ) : null}
                      </div>
                    </TableCell>
                    <TableCell className="px-2 py-2 text-right" />
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {view === "history" && hasMoreHistory && !historyQuery.isPending ? (
            <div className="border-t bg-muted/20 px-4 py-2 text-center">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setHistoryLimit((l) => Math.min(l + HISTORY_PAGE_SIZE, 500))}
                disabled={historyQuery.isFetching || historyLimit >= 500}
              >
                {historyQuery.isFetching
                  ? "Loading..."
                  : historyLimit >= 500
                    ? "Max 500 shown"
                    : `Load more (${historyTotal - historyItems.length} left)`}
              </Button>
            </div>
          ) : null}
        </div>
      </CardContent>

      <RejectDialog
        open={rejectTarget !== null}
        onOpenChange={(next) => {
          if (!next) setRejectTarget(null);
        }}
        onConfirm={handleRejectConfirm}
        isPending={rejectMut.isPending}
      />
    </Card>
  );
}
