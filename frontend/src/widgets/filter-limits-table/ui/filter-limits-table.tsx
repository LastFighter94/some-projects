import { useState } from "react";
import { Clock, Pencil } from "lucide-react";

import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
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
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { isSuperAdmin, useCurrentUser } from "@/entities/auth";
import { isEditableFilter, type FilterLimit } from "@/entities/filter-limits";
import { useFilterLimitsQuery } from "@/features/filter-limits-admin/model/queries";
import { formatDailyLimit, prettyFilterName } from "../lib/format";
import { EditLimitDialog } from "./edit-limit-dialog";

type Props = {
  onNavigateToApprovals?: () => void;
};

function Badge({
  children,
  variant = "default",
}: {
  children: React.ReactNode;
  variant?: "default" | "warning";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium",
        variant === "warning"
          ? "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700/40 dark:bg-amber-950/40 dark:text-amber-300"
          : "border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700/40 dark:bg-emerald-950/40 dark:text-emerald-300",
      )}
    >
      {children}
    </span>
  );
}

export function FilterLimitsTable({ onNavigateToApprovals }: Props) {
  const user = useCurrentUser();
  const canEdit = isSuperAdmin(user);

  const [editing, setEditing] = useState<FilterLimit | null>(null);
  const [open, setOpen] = useState(false);

  const { data, isPending, isError, error, refetch, isFetching } = useFilterLimitsQuery();

  const startEdit = (filter: FilterLimit) => {
    setEditing(filter);
    setOpen(true);
  };

  return (
    <>
      <Card className="rounded-md overflow-hidden pt-0 gap-0">
        <div className="h-[45px] px-4 flex items-center justify-between bg-muted/40 border-b">
          <h2 className="text-base font-semibold leading-none">Daily limits</h2>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            {isFetching ? "Refreshing..." : "Refresh"}
          </Button>
        </div>

        <CardContent className="p-0">
          <div className="overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="px-4">Filter</TableHead>
                  <TableHead className="px-2">Daily limit</TableHead>
                  <TableHead className="px-2">Default</TableHead>
                  <TableHead className="px-2">Status</TableHead>
                  <TableHead className="w-24 px-2 text-right" />
                </TableRow>
              </TableHeader>
              <TableBody className="border-t">
                {isPending ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <TableRow key={`skeleton-${i}`}>
                      <TableCell className="px-4 py-3">
                        <Skeleton className="h-4 w-40" />
                      </TableCell>
                      <TableCell className="px-2">
                        <Skeleton className="h-4 w-16" />
                      </TableCell>
                      <TableCell className="px-2">
                        <Skeleton className="h-4 w-16" />
                      </TableCell>
                      <TableCell className="px-2">
                        <Skeleton className="h-4 w-24" />
                      </TableCell>
                      <TableCell className="px-2 text-right">
                        <Skeleton className="ml-auto h-8 w-16" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : isError ? (
                  <TableRow>
                    <TableCell colSpan={5} className="px-4 py-6 text-sm text-destructive">
                      Failed to load filter limits: {getErrorMessage(error)}
                    </TableCell>
                  </TableRow>
                ) : !data || data.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="px-4 py-6 text-sm text-muted-foreground">
                      No filters configured
                    </TableCell>
                  </TableRow>
                ) : (
                  data.map((row) => {
                    const editable = isEditableFilter(row.filter_name);
                    const editDisabled = !editable || row.pending_change;
                    const editTooltip = !editable
                      ? "This filter limit is read-only"
                      : row.pending_change
                        ? "A pending request already exists for this filter"
                        : undefined;

                    return (
                      <TableRow key={row.filter_name}>
                        <TableCell className="px-4 py-3 text-sm font-medium">
                          {prettyFilterName(row.filter_name)}
                          <div className="text-xs text-muted-foreground font-normal">
                            {row.filter_name}
                          </div>
                        </TableCell>
                        <TableCell className="px-2 text-sm">
                          {formatDailyLimit(row.daily_limit)}
                        </TableCell>
                        <TableCell className="px-2 text-sm text-muted-foreground">
                          {formatDailyLimit(row.default_limit)}
                        </TableCell>
                        <TableCell className="px-2">
                          <div className="flex flex-wrap gap-1.5">
                            {row.is_override ? <Badge>Override</Badge> : null}
                            {row.pending_change ? (
                              <Badge variant="warning">
                                <Clock className="h-3 w-3" />
                                Pending
                              </Badge>
                            ) : null}
                            {!row.is_override && !row.pending_change ? (
                              <span className="text-xs text-muted-foreground">Default</span>
                            ) : null}
                          </div>
                        </TableCell>
                        <TableCell className="w-24 px-2 py-2 text-right">
                          {canEdit ? (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => startEdit(row)}
                              disabled={editDisabled}
                              title={editTooltip}
                              aria-label="Edit limit"
                            >
                              <Pencil className="h-3.5 w-3.5" />
                              Edit
                            </Button>
                          ) : null}
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <EditLimitDialog
        filter={editing}
        open={open}
        onOpenChange={(next) => {
          setOpen(next);
          if (!next) setEditing(null);
        }}
        onNavigateToApprovals={onNavigateToApprovals}
      />
    </>
  );
}
