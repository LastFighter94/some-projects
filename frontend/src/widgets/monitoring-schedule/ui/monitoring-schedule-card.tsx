import { useEffect, useState } from "react";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { fmtDateTime } from "@/shared/lib/format/date";
import { getMonitoringSchedule } from "@/entities/monitoring/model/api";
import type { MonitoringScheduleSummaryDto } from "@/entities/monitoring/model/types";
import { cn } from "@/shared/lib/utils";

type Props = {
  domainId: number | null;
  scheduleFromDetails?: MonitoringScheduleSummaryDto | null;
};

function Row({ label, last, next }: { label: string; last: string | null; next: string | null }) {
  return (
    <div className="grid grid-cols-[160px_1fr_1fr] gap-3 items-center text-sm">
      <span className="font-medium">{label}</span>
      <span className="text-muted-foreground">{fmtDateTime(last, "—")}</span>
      <span>{fmtDateTime(next, "—")}</span>
    </div>
  );
}

function BoolRow({ label, value }: { label: string; value: boolean }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span
        className={cn(
          "h-2.5 w-2.5 rounded-full",
          value ? "bg-green-500" : "bg-muted-foreground/40",
        )}
      />
      <span>{label}:</span>
      <span className="font-medium">{value ? "Yes" : "No"}</span>
    </div>
  );
}

type FetchPhase = "idle" | "loading" | "ready" | "not_found";

function MonitoringScheduleCardInner({ domainId, scheduleFromDetails }: Props) {
  const [fetched, setFetched] = useState<MonitoringScheduleSummaryDto | null>(null);
  const [fetchPhase, setFetchPhase] = useState<FetchPhase>(() =>
    domainId != null && scheduleFromDetails == null ? "loading" : "idle",
  );

  const schedule = scheduleFromDetails ?? fetched;
  const loading = domainId != null && scheduleFromDetails == null && fetchPhase === "loading";
  const notFound = domainId != null && scheduleFromDetails == null && fetchPhase === "not_found";

  useEffect(() => {
    if (domainId == null || scheduleFromDetails) {
      return;
    }

    let cancelled = false;

    getMonitoringSchedule(domainId)
      .then((data) => {
        if (!cancelled) {
          setFetched(data);
          setFetchPhase("ready");
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const status = (err as { status?: number }).status;
          setFetched(null);
          setFetchPhase(status === 404 ? "not_found" : "ready");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [domainId, scheduleFromDetails]);

  return (
    <Card className="h-full w-full rounded-md overflow-hidden pt-0 gap-0">
      <div className="h-[45px] px-4 flex items-center bg-muted/40 border-b">
        <div className="text-base font-semibold leading-none">Monitoring schedule</div>
      </div>

      <CardContent className="px-4 py-4 text-sm flex-1 min-h-0 overflow-auto">
        {loading && <div className="text-muted-foreground">Loading...</div>}

        {!loading && notFound && <div className="text-muted-foreground">Not monitored</div>}

        {!loading && !notFound && schedule && (
          <div className="grid gap-3">
            <div className="grid grid-cols-[160px_1fr_1fr] gap-3 text-xs text-muted-foreground font-medium uppercase tracking-wide">
              <span>Check</span>
              <span>Last</span>
              <span>Next</span>
            </div>

            <Row label="Whois" last={schedule.whois_last_check} next={schedule.whois_next_check} />
            <Row label="NS" last={schedule.ns_last_check} next={schedule.ns_next_check} />
            <Row label="HTTP" last={schedule.http_last_check} next={schedule.http_next_check} />
            <Row
              label="For Sale"
              last={schedule.forsale_last_check}
              next={schedule.forsale_next_check}
            />

            <div className="border-t pt-3 mt-1 flex gap-6">
              <BoolRow label="One-time checks" value={Boolean(schedule.one_time_checks_done)} />
              <BoolRow label="Notification sent" value={Boolean(schedule.notification_sent)} />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function MonitoringScheduleCard(props: Props) {
  const key = props.domainId == null ? "none" : String(props.domainId);
  return <MonitoringScheduleCardInner key={key} {...props} />;
}
