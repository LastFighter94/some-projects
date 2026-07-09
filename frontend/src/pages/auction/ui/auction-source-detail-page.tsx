import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { canManageAuctionIntegration, useCurrentUser } from "@/entities/auth";
import { auctionSourceLastStatusMeta } from "@/entities/auction/lib/status-meta";
import { fmtDateTime } from "@/shared/lib/format/date";
import { ApiError } from "@/shared/api/api-error";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Input } from "@/shared/ui/kit/input";
import { Label } from "@/shared/ui/kit/label";
import { Textarea } from "@/shared/ui/kit/textarea";
import { Loader } from "@/shared/ui/loader/loader";
import {
  useAuctionRunsQuery,
  useAuctionSourceQuery,
  usePatchAuctionSourceMutation,
  useRunAuctionSourceMutation,
} from "@/features/auction/model/queries";

function formatCount(v: number | null | undefined): string {
  if (v == null || !Number.isFinite(v)) return "—";
  return new Intl.NumberFormat("en-US").format(v);
}

export default function AuctionSourceDetailPage() {
  const { source: rawSource } = useParams();
  const source = rawSource ? decodeURIComponent(rawSource) : "";
  const navigate = useNavigate();
  const user = useCurrentUser();
  const canManage = canManageAuctionIntegration(user);

  const detailQuery = useAuctionSourceQuery(source || undefined, { poll: true });
  const lastRunQuery = useAuctionRunsQuery(
    { source, limit: 1, offset: 0 },
    { enabled: Boolean(source) },
  );

  const patchMutation = usePatchAuctionSourceMutation();
  const runMutation = useRunAuctionSourceMutation();

  const detail = detailQuery.data;

  const [enabled, setEnabled] = useState(true);
  const [pollingMin, setPollingMin] = useState(60);
  const [configText, setConfigText] = useState("{}");
  const [runCooldown, setRunCooldown] = useState(false);

  useEffect(() => {
    if (!detail) return;
    setEnabled(detail.enabled);
    setPollingMin(detail.polling_interval_minutes);
    setConfigText(JSON.stringify(detail.config ?? {}, null, 2));
  }, [detail]);

  const onSave = async () => {
    if (!source) return;
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(configText) as Record<string, unknown>;
      if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Config must be a JSON object");
      }
    } catch (e) {
      useNotifyStore.getState().show({
        type: "error",
        title: "Invalid config",
        message: getErrorMessage(e),
      });
      return;
    }

    const pm = Math.max(1, Math.floor(Number(pollingMin)) || 1);

    try {
      await patchMutation.mutateAsync({
        source,
        body: {
          enabled,
          polling_interval_minutes: pm,
          config: parsed,
        },
      });
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: "Source settings updated.",
      });
    } catch (e) {
      useNotifyStore.getState().show({
        type: "error",
        title: "Save failed",
        message: getErrorMessage(e),
      });
    }
  };

  const onRun = async () => {
    if (!source) return;
    try {
      const res = await runMutation.mutateAsync(source);
      useNotifyStore.getState().show({
        type: "success",
        title: "Run started",
        message: `Run #${res.run_id} started — see Auction → Runs (filter by this source).`,
      });
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        useNotifyStore.getState().show({
          type: "error",
          title: "Already running",
          message: getErrorMessage(err),
        });
        setRunCooldown(true);
        window.setTimeout(() => setRunCooldown(false), 5000);
        return;
      }
      useNotifyStore.getState().show({
        type: "error",
        title: "Run failed",
        message: getErrorMessage(err),
      });
    }
  };

  const lastSummary = lastRunQuery.data?.items?.[0];
  const statusBadgeSource = auctionSourceLastStatusMeta(detail?.last_status ?? "never_run", {
    lastError: detail?.last_error,
  });

  if (!source) {
    navigate("/modules/auction/sources", { replace: true });
    return null;
  }

  return (
    <div className="flex flex-col gap-4 min-h-0 overflow-y-auto scrollbar-thin pr-1">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => navigate("/modules/auction/sources")}
        >
          Back to sources
        </Button>
      </div>

      {detailQuery.isLoading ? (
        <div className="flex justify-center p-8">
          <Loader />
        </div>
      ) : detailQuery.isError ? (
        <div className="text-destructive text-sm">{getErrorMessage(detailQuery.error)}</div>
      ) : detail ? (
        <>
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="text-lg font-semibold">{detail.name}</h2>
            <span className={statusBadgeSource.className} title={statusBadgeSource.title}>
              {statusBadgeSource.label}
            </span>
          </div>

          <Card className="gap-0 py-3">
            <CardContent className="space-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">Code:</span>{" "}
                <code className="text-xs bg-muted px-1 py-0.5 rounded">{detail.source}</code>
              </div>
              <div>
                <span className="text-muted-foreground">Integration:</span>{" "}
                {detail.integration_type}
              </div>
              <div>
                <span className="text-muted-foreground">Next run:</span>{" "}
                {detail.next_run_at ? fmtDateTime(detail.next_run_at) : "—"}
              </div>
              <div>
                <span className="text-muted-foreground">Last run:</span>{" "}
                {detail.last_run_at ? fmtDateTime(detail.last_run_at) : "—"}
              </div>
              {detail.last_error ? (
                <div className="text-destructive text-xs pt-1">Last error: {detail.last_error}</div>
              ) : null}
            </CardContent>
          </Card>

          <Card className="gap-0 py-3">
            <div className="px-6 pt-4 pb-2 text-base font-semibold border-b">Last run summary</div>
            <CardContent className="py-4 text-sm space-y-2">
              {lastRunQuery.isLoading ? (
                <Loader />
              ) : lastSummary ? (
                <>
                  <div>
                    #{lastSummary.id} — {lastSummary.status} —{" "}
                    {lastSummary.started_at ? fmtDateTime(lastSummary.started_at) : "—"}
                    {lastSummary.finished_at ? (
                      <> → {fmtDateTime(lastSummary.finished_at)}</>
                    ) : null}
                  </div>
                  <div className="text-muted-foreground">
                    Fetched / Normalized / Matched / Skipped —{" "}
                    {`${formatCount(lastSummary.fetched_count)} / ${formatCount(lastSummary.normalized_count)} / ${formatCount(lastSummary.matched_count)} / ${formatCount(lastSummary.skipped_not_in_database_count)}`}
                  </div>
                  <div className="text-muted-foreground">
                    Created / Updated / Ended (items) —{" "}
                    {`${formatCount(lastSummary.created_items_count)} / ${formatCount(lastSummary.updated_items_count)} / ${formatCount(lastSummary.ended_items_count)}`}
                  </div>
                  {(lastSummary.error_count ?? 0) > 0 ? (
                    <div title={lastSummary.error_message ?? undefined}>
                      Errors: {formatCount(lastSummary.error_count)}
                    </div>
                  ) : null}
                </>
              ) : (
                <div className="text-muted-foreground">No runs yet.</div>
              )}
            </CardContent>
          </Card>

          <Card className="gap-0 py-3">
            <div className="px-6 pt-4 pb-2 text-base font-semibold border-b">Configuration</div>
            <CardContent className="py-4 space-y-4">
              {canManage ? (
                <>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="auction-enabled"
                      className="h-4 w-4 rounded border border-input accent-primary cursor-pointer shrink-0"
                      checked={enabled}
                      onChange={(e) => setEnabled(e.target.checked)}
                    />
                    <Label htmlFor="auction-enabled" className="cursor-pointer font-normal">
                      Enabled
                    </Label>
                  </div>
                  <div className="space-y-2 max-w-xs">
                    <Label htmlFor="auction-polling">Polling interval (minutes)</Label>
                    <Input
                      id="auction-polling"
                      type="number"
                      min={1}
                      value={pollingMin}
                      onChange={(e) => setPollingMin(Number(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="auction-config">Config (JSON)</Label>
                    <Textarea
                      id="auction-config"
                      className="font-mono text-xs min-h-[200px]"
                      value={configText}
                      onChange={(e) => setConfigText(e.target.value)}
                      spellCheck={false}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      onClick={() => void onSave()}
                      disabled={patchMutation.isPending}
                    >
                      {patchMutation.isPending ? "Saving…" : "Save"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => void onRun()}
                      disabled={runMutation.isPending || runCooldown}
                    >
                      {runMutation.isPending ? "Starting…" : "Run now"}
                    </Button>
                    <Button type="button" variant="ghost" asChild>
                      <Link
                        to={`/modules/auction/runs?${new URLSearchParams({ source }).toString()}`}
                      >
                        View runs
                      </Link>
                    </Button>
                  </div>
                </>
              ) : (
                <pre className="text-xs bg-muted/50 rounded-md p-3 overflow-auto max-h-[320px] whitespace-pre-wrap font-mono">
                  {configText || "{}"}
                </pre>
              )}
            </CardContent>
          </Card>
        </>
      ) : null}
    </div>
  );
}
