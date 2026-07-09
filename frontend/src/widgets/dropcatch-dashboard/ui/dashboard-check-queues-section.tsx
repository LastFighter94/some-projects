import { useEffect, useState } from "react";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";
import { fmtNumber } from "@/shared/ui/dashboard";

import { getDashboardCheckQueues } from "@/entities/dashboard/model/api";
import type { CheckQueueDto, DashboardCheckQueuesDto } from "@/entities/dashboard/model/types";

async function fetchCheckQueues(): Promise<DashboardCheckQueuesDto> {
  return getDashboardCheckQueues();
}

const QUEUE_REFRESH_MS = 15_000;
const QUEUE_MAX_BACKOFF_MS = 5 * 60_000;

const QUEUE_LABELS: Record<string, string> = {
  pipeline: "Pipeline",
  whois: "WHOIS",
  ns_check: "NS Check",
  http_check: "HTTP Check",
  for_sale: "For Sale",
  ahrefs_check: "Ahrefs",
  webarchive: "Web Archive",
  spam_blacklist: "Spam Blacklist",
};

type QueueRowProps = {
  row: CheckQueueDto;
  isPipeline?: boolean;
  isLoading: boolean;
};

function QueueRow({ row, isPipeline, isLoading }: QueueRowProps) {
  const label = QUEUE_LABELS[row.name] ?? row.name;

  const cell = (v: number) =>
    isLoading ? <Loader size={12} /> : <span className="tabular-nums">{fmtNumber(v)}</span>;

  return (
    <tr
      className={cn(
        "border-t border-black/[0.05] transition-colors hover:bg-muted/30",
        isPipeline && "bg-muted/20 font-medium",
      )}
    >
      <td className="py-2.5 pl-5 pr-3">
        <div className="flex items-center gap-2">
          {isPipeline && (
            <span className="relative inline-flex h-1.5 w-1.5 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/60 opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
          )}
          <Text size="sm" className="leading-none">
            {label}
          </Text>
        </div>
      </td>
      <td className="py-2.5 px-3 text-right text-sm text-muted-foreground">{cell(row.pending)}</td>
      <td className="py-2.5 px-3 text-right text-sm text-muted-foreground">
        {cell(row.in_progress)}
      </td>
      <td className="py-2.5 px-3 text-right text-sm text-muted-foreground">
        {cell(row.completed)}
      </td>
      <td className="py-2.5 pl-3 pr-5 text-right text-sm">
        {isLoading ? (
          <Loader size={12} />
        ) : (
          <span className={cn("tabular-nums font-medium", row.failed > 0 && "text-rose-500")}>
            {fmtNumber(row.failed)}
          </span>
        )}
      </td>
    </tr>
  );
}

export function DashboardCheckQueuesSection() {
  const [data, setData] = useState<DashboardCheckQueuesDto | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;

    const tick = async (showLoader: boolean, delay: number) => {
      if (showLoader) setIsLoading(true);
      setError(null);
      let nextDelay = QUEUE_REFRESH_MS;
      try {
        const payload = await fetchCheckQueues();
        if (!cancelled) setData(payload);
      } catch (e) {
        if (!cancelled) setError(getErrorMessage(e));
        nextDelay = Math.min(delay * 2, QUEUE_MAX_BACKOFF_MS);
      } finally {
        if (!cancelled && showLoader) setIsLoading(false);
        if (!cancelled) {
          timer = setTimeout(() => void tick(false, nextDelay), nextDelay);
        }
      }
    };

    void tick(true, QUEUE_REFRESH_MS);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Text size="md" weight="semibold" className="leading-none tracking-tight">
              Check queues
            </Text>
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/60 opacity-75 animate-ping" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            <Text size="xs" variant="muted" className="leading-none uppercase tracking-[0.08em]">
              live
            </Text>
          </div>
          <Text size="xs" variant="muted" className="leading-tight">
            Current state of all check queues — refreshes every 15s.
          </Text>
        </div>
        {data?.total_in_queue != null && !isLoading ? (
          <Text size="xs" variant="muted">
            Total in queue{" "}
            <span className="font-semibold text-foreground tabular-nums">
              {fmtNumber(data.total_in_queue)}
            </span>
          </Text>
        ) : null}
      </div>

      {error ? (
        <Text variant="danger" size="sm">
          {error}
        </Text>
      ) : (
        <Card className="bg-card border border-black/[0.06] py-0 gap-0 shadow-[0_1px_0_0_rgba(15,23,42,0.02)] overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-black/[0.06] bg-muted/30">
                <th className="py-2 pl-5 pr-3">
                  <Text
                    size="xs"
                    variant="muted"
                    weight="medium"
                    className="uppercase tracking-[0.08em]"
                  >
                    Queue
                  </Text>
                </th>
                {(["Pending", "In progress", "Completed", "Failed"] as const).map((col) => (
                  <th key={col} className="py-2 px-3 text-right">
                    <Text
                      size="xs"
                      variant="muted"
                      weight="medium"
                      className="uppercase tracking-[0.08em]"
                    >
                      {col}
                    </Text>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data?.pipeline ? (
                <QueueRow row={data.pipeline} isPipeline isLoading={isLoading} />
              ) : null}
              {(data?.queues ?? []).map((q) => (
                <QueueRow key={q.name} row={q} isLoading={isLoading} />
              ))}
              {isLoading && !data ? (
                <tr>
                  <td colSpan={5} className="py-6 text-center">
                    <Loader size={18} />
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </Card>
      )}
    </section>
  );
}
