import { useNavigate } from "react-router-dom";

import { canManageAuctionIntegration, useCurrentUser } from "@/entities/auth";
import { auctionSourceLastStatusMeta } from "@/entities/auction/lib/status-meta";
import { fmtDateTime } from "@/shared/lib/format/date";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { ApiError } from "@/shared/api/api-error";
import { useNotifyStore } from "@/shared/model/notify.store";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/kit/table";
import { Loader } from "@/shared/ui/loader/loader";
import {
  useAuctionSourcesQuery,
  useRunAuctionSourceMutation,
} from "@/features/auction/model/queries";

export default function AuctionSourcesListPage() {
  const navigate = useNavigate();
  const user = useCurrentUser();
  const canManage = canManageAuctionIntegration(user);

  const query = useAuctionSourcesQuery({ poll: true });
  const runMutation = useRunAuctionSourceMutation();

  const items = query.data?.items ?? [];

  const runNow = async (source: string, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const res = await runMutation.mutateAsync(source);
      useNotifyStore.getState().show({
        type: "success",
        title: "Run started",
        message: `Run #${res.run_id} started — see Runs log.`,
      });
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        useNotifyStore.getState().show({
          type: "error",
          title: "Already running",
          message: getErrorMessage(err),
        });
        return;
      }
      useNotifyStore.getState().show({
        type: "error",
        title: "Run failed",
        message: getErrorMessage(err),
      });
    }
  };

  return (
    <Card className="min-h-0 flex-1 py-0 gap-0 overflow-hidden flex flex-col">
      <CardContent className="h-full min-h-0 p-0 flex flex-col">
        {query.isLoading ? (
          <div className="flex flex-1 items-center justify-center p-8">
            <Loader />
          </div>
        ) : query.isError ? (
          <div className="p-4 text-destructive text-sm">{getErrorMessage(query.error)}</div>
        ) : (
          <div className="h-full min-h-0 overflow-auto rounded-xl">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="px-4">Source</TableHead>
                  <TableHead className="px-4">Status</TableHead>
                  <TableHead className="px-4">Last run</TableHead>
                  <TableHead className="w-28 px-2 text-right" />
                </TableRow>
              </TableHeader>
              <TableBody className="border-t">
                {items.map((row) => {
                  const badge = auctionSourceLastStatusMeta(row.last_status, {
                    lastError: row.last_error,
                  });
                  return (
                    <TableRow
                      key={row.source}
                      className="cursor-pointer hover:bg-muted/40"
                      onClick={() =>
                        navigate(`/modules/auction/sources/${encodeURIComponent(row.source)}`)
                      }
                    >
                      <TableCell className="px-4 py-3 text-sm font-medium">{row.name}</TableCell>
                      <TableCell className="px-4 py-3">
                        <span
                          className={badge.className}
                          title={badge.title ?? row.last_error ?? undefined}
                        >
                          {badge.label}
                        </span>
                      </TableCell>
                      <TableCell className="px-4 py-3 text-sm text-muted-foreground">
                        {row.last_run_at ? fmtDateTime(row.last_run_at) : "—"}
                      </TableCell>
                      <TableCell className="px-2 py-2 text-right">
                        {canManage ? (
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            className="h-8"
                            disabled={runMutation.isPending}
                            onClick={(e) => void runNow(row.source, e)}
                          >
                            Run now
                          </Button>
                        ) : (
                          <span className="text-xs text-muted-foreground">—</span>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
