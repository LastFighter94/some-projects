import { useEffect, useState } from "react";

import { getDashboardServicesStatus } from "@/entities/dashboard/model/api";
import type { DashboardServiceStatusDto } from "@/entities/dashboard/model/types";
import { fmtShortEn } from "@/shared/lib/format/date";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/kit/card";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";
import { fmtNumber } from "@/shared/ui/dashboard";

async function fetchServicesStatus(): Promise<DashboardServiceStatusDto[]> {
  return getDashboardServicesStatus();
}

const SERVICE_LABELS: Record<string, string> = {
  ahrefs: "Ahrefs",
  whois: "WHOIS",
  ns: "NS Check",
  http: "HTTP Check",
  for_sale: "For Sale",
  webarchive: "Web Archive",
  spam_blacklist: "Spam Blacklist",
  spamzilla: "SpamZilla",
  auction_parsers: "Auction Parsers",
};

const STATUS_DOT: Record<string, string> = {
  ok: "bg-emerald-500",
  warning: "bg-amber-500",
  error: "bg-rose-500",
};

const STATUS_LABEL: Record<string, string> = {
  ok: "OK",
  warning: "Warning",
  error: "Error",
};

const STATUS_TEXT: Record<string, string> = {
  ok: "text-emerald-600",
  warning: "text-amber-600",
  error: "text-rose-600",
};

function fmtRate(rate: number): string {
  return `${(rate * 100).toFixed(1)}%`;
}

const ERROR_RATE_CRITICAL = 0.5;
const ERROR_RATE_WARNING = 0;

const TABLE_COLS = [
  "Service",
  "Status",
  "Success",
  "Failed",
  "Error rate",
  "Queue",
  "Last success",
  "Last error",
] as const;

export function DashboardServicesStatusSection() {
  const [data, setData] = useState<DashboardServiceStatusDto[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const payload = await fetchServicesStatus();
        if (!cancelled) setData(payload);
      } catch (e) {
        if (!cancelled) setError(getErrorMessage(e));
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Text size="md" weight="semibold" className="leading-none tracking-tight">
          Services status
        </Text>
        <Text size="xs" variant="muted" className="leading-tight">
          Health of each service.
        </Text>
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
                {TABLE_COLS.map((col) => (
                  <th
                    key={col}
                    className={cn(
                      "py-2 px-3 first:pl-5 last:pr-5",
                      col === "Service" ? "" : "text-right",
                    )}
                  >
                    <Text
                      size="xs"
                      variant="muted"
                      weight="medium"
                      className="uppercase tracking-[0.08em] whitespace-nowrap"
                    >
                      {col}
                    </Text>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {isLoading && !data ? (
                <tr>
                  <td colSpan={TABLE_COLS.length} className="py-6 text-center">
                    <Loader size={18} />
                  </td>
                </tr>
              ) : (
                (data ?? []).map((svc, idx) => (
                  <tr
                    key={svc.service}
                    className={cn(
                      "border-t border-black/[0.05] transition-colors hover:bg-muted/30",
                      idx === 0 && "border-t-0",
                    )}
                  >
                    <td className="py-2.5 pl-5 pr-3">
                      <Text size="sm" className="leading-none whitespace-nowrap">
                        {SERVICE_LABELS[svc.service] ?? svc.service}
                      </Text>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-sm font-medium whitespace-nowrap",
                          STATUS_TEXT[svc.status],
                        )}
                      >
                        <span
                          className={cn(
                            "h-1.5 w-1.5 rounded-full shrink-0",
                            STATUS_DOT[svc.status],
                          )}
                        />
                        {STATUS_LABEL[svc.status]}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-sm text-muted-foreground tabular-nums">
                      {isLoading ? <Loader size={12} /> : fmtNumber(svc.successful_checks)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-sm tabular-nums">
                      {isLoading ? (
                        <Loader size={12} />
                      ) : (
                        <span
                          className={
                            svc.failed_checks > 0
                              ? "text-rose-500 font-medium"
                              : "text-muted-foreground"
                          }
                        >
                          {fmtNumber(svc.failed_checks)}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right text-sm tabular-nums">
                      {isLoading ? (
                        <Loader size={12} />
                      ) : (
                        <span
                          className={
                            svc.error_rate > ERROR_RATE_CRITICAL
                              ? "text-rose-500 font-medium"
                              : svc.error_rate > ERROR_RATE_WARNING
                                ? "text-amber-600"
                                : "text-muted-foreground"
                          }
                        >
                          {fmtRate(svc.error_rate)}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right text-sm text-muted-foreground tabular-nums">
                      {isLoading ? <Loader size={12} /> : fmtNumber(svc.queue_size)}
                    </td>
                    <td className="py-2.5 px-3 text-right text-xs text-muted-foreground whitespace-nowrap">
                      {fmtShortEn(svc.last_success_at)}
                    </td>
                    <td className="py-2.5 pl-3 pr-5 text-right">
                      <div className="flex flex-col items-end gap-0.5">
                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                          {fmtShortEn(svc.last_error_at)}
                        </span>
                        {svc?.last_error_message ? (
                          <span
                            className="text-xs text-rose-500 max-w-[180px] truncate"
                            title={svc?.last_error_message}
                          >
                            {svc?.last_error_message}
                          </span>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </Card>
      )}
    </section>
  );
}
