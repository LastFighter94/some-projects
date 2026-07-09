import { parseWhoisOrRdap } from "@/entities/domain/lib/whois-or-rdap";
import { useDomainDetailsStore } from "@/entities/domain/model/domain-details.store";
import {
  selectLatestHttpCheck,
  selectLatestNsCheck,
  selectWhoisSource,
} from "@/entities/domain/model/selectors";
import type { DomainDetailsFilterResult } from "@/entities/domain/model/types";
import { cn } from "@/shared/lib/utils";
import { fmtDateTime } from "@/shared/lib/format/date";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { useMemo } from "react";
import { MonitoringScheduleCard } from "@/widgets/monitoring-schedule/ui/monitoring-schedule-card";

export function AdditionalDomainInfo() {
  const details = useDomainDetailsStore((s) => s.details);
  const selectedId = useDomainDetailsStore((s) => s.selectedId);

  const filters = useDomainDetailsStore((s) => s.details?.filter_results);

  const whoisSource = useMemo(() => selectWhoisSource(details), [details]);
  const latestHttp = useMemo(() => selectLatestHttpCheck(details), [details]);
  const latestNs = useMemo(() => selectLatestNsCheck(details), [details]);

  const whoisObj = useMemo(() => {
    if (!whoisSource || whoisSource.kind !== "raw") return null;
    return parseWhoisOrRdap(whoisSource.raw);
  }, [whoisSource]);

  const WHOIS_LABELS: Record<string, string> = {
    whois_status: "Status",
    provider: "Provider",
    registrar: "Registrar",
    expiry_date: "Expiry date",
    checked_at: "Checked at",
    previous_domain_status: "Previous status",
    new_domain_status: "New status",
    domain_status_changed: "Status changed",
  };

  return (
    <div className="grid grid-cols-3 gap-[12px] h-full min-h-0">
      <MonitoringScheduleCard
        domainId={selectedId}
        scheduleFromDetails={details?.monitoring_schedule ?? undefined}
      />

      <Card className="h-full min-h-0 w-full rounded-md overflow-hidden pt-0 gap-0">
        <div className="h-[45px] px-4 flex items-center bg-muted/40 border-b min-w-0">
          <div className="text-base font-semibold leading-none shrink-0">WHOIS information</div>
        </div>

        <CardContent className="px-4 py-4 text-sm flex-1 min-h-0 overflow-auto">
          {!whoisSource ? (
            <div className="text-muted-foreground">No WHOIS data</div>
          ) : whoisSource.kind === "structured" ? (
            <WhoisStructured data={whoisSource.filter.data} labels={WHOIS_LABELS} />
          ) : whoisObj ? (
            <WhoisRaw data={whoisObj} />
          ) : (
            <div className="text-muted-foreground">No WHOIS data</div>
          )}

          <div className="mt-4 pt-3 border-t border-border/80">
            <div className="text-sm font-semibold mb-2 text-foreground">Latest HTTP check</div>
            <HttpCheckSummary filter={latestHttp} />
          </div>

          <div className="mt-4 pt-3 border-t border-border/80">
            <div className="text-sm font-semibold mb-2 text-foreground">Latest NS check</div>
            <NsCheckSummary filter={latestNs} />
          </div>
        </CardContent>
      </Card>

      <Card className="h-full min-h-0 w-full rounded-md overflow-hidden pt-0 gap-0">
        <div className="h-[45px] px-4 flex items-center bg-muted/40 border-b">
          <div className="text-base font-semibold leading-none">Filter history</div>
        </div>

        <CardContent className="px-4 py-4 text-sm flex-1 min-h-0 overflow-auto">
          <div className="text-muted-foreground">
            {filters &&
              filters.map((filter) => (
                <div key={filter.id} className="flex flex-col gap-1.5 pb-4 items-start">
                  <div className="flex gap-2 items-center">
                    <div
                      className={cn(
                        filter.status === "failed" || filter.status === "error"
                          ? "bg-red-500"
                          : filter.status === "skipped"
                            ? "bg-gray-500"
                            : "bg-green-500",
                        "relative w-[12px] h-[12px] rounded-xl shrink-0",
                      )}
                    />
                    <div className="text-sm font-normal text-black">{filter.filter_name}</div>
                    <div className="text-xs text-muted-foreground ml-auto whitespace-nowrap">
                      {fmtDateTime(filter.created_at)}
                    </div>
                  </div>

                  {filter.status === "error" && filter.error_message && (
                    <div className="pl-5 text-xs text-red-600">{filter.error_message}</div>
                  )}

                  {filter?.data?.detailed_fail_reasons &&
                    filter.data.detailed_fail_reasons.map((reason, index) => (
                      <div
                        key={reason.reason + `${index}`}
                        className="pl-5 pb-1 text-black text-sm"
                      >
                        <strong>Reason: </strong>
                        {reason.reason}
                        {reason.reason_value && (
                          <div>
                            <strong>Value:</strong> {reason.reason_value}
                          </div>
                        )}
                      </div>
                    ))}
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function HttpCheckSummary({ filter }: { filter: DomainDetailsFilterResult | null }) {
  if (!filter) {
    return <div className="text-muted-foreground">No HTTP check data</div>;
  }
  if (filter.status === "skipped") {
    return <div className="text-muted-foreground">Check skipped</div>;
  }
  if (filter.status === "failed" || filter.status === "error") {
    return (
      <div className="grid gap-2">
        <div className="text-foreground">Check error</div>
        {filter.error_message ? (
          <div className="text-xs text-muted-foreground whitespace-pre-wrap break-words">
            {filter.error_message}
          </div>
        ) : null}
      </div>
    );
  }
  return (
    <div className="grid gap-2">
      {filter.data.checked_at ? (
        <WhoisRow label="Checked at" value={fmtDateTime(filter.data.checked_at)} />
      ) : null}
      {filter.data.response_ms !== undefined && filter.data.response_ms !== null ? (
        <WhoisRow label="Response time (ms)" value={String(filter.data.response_ms)} />
      ) : null}
      {filter.data.error_category ? (
        <WhoisRow label="Category" value={filter.data.error_category} />
      ) : null}
      {!filter.data.checked_at &&
      filter.data.response_ms === undefined &&
      !filter.data.error_category ? (
        <div className="text-muted-foreground">No data in check response</div>
      ) : null}
    </div>
  );
}

function NsCheckSummary({ filter }: { filter: DomainDetailsFilterResult | null }) {
  if (!filter) {
    return <div className="text-muted-foreground">No NS check data</div>;
  }
  if (filter.status === "skipped") {
    return <div className="text-muted-foreground">Check skipped</div>;
  }
  if (filter.status === "failed" || filter.status === "error") {
    return (
      <div className="grid gap-2">
        <div className="text-foreground">Check error</div>
        {filter.error_message ? (
          <div className="text-xs text-muted-foreground whitespace-pre-wrap break-words">
            {filter.error_message}
          </div>
        ) : null}
      </div>
    );
  }
  return (
    <div className="grid gap-2">
      {filter.data.checked_at ? (
        <WhoisRow label="Checked at" value={fmtDateTime(filter.data.checked_at)} />
      ) : null}
      {filter.data.name_servers && filter.data.name_servers.length > 0 ? (
        <WhoisRow label="NS servers" value={filter.data.name_servers.join("\n")} />
      ) : filter.data.checked_at ? (
        <WhoisRow label="NS servers" value="—" />
      ) : (
        <div className="text-muted-foreground">No data in check response</div>
      )}
    </div>
  );
}

function WhoisRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[220px_1fr] gap-3 items-start">
      <div className="text-muted-foreground truncate">{label}</div>
      <div className="whitespace-pre-wrap break-words text-foreground">{value || "—"}</div>
    </div>
  );
}

const STRUCTURED_KEYS = [
  "whois_status",
  "provider",
  "registrar",
  "expiry_date",
  "checked_at",
  "previous_domain_status",
  "new_domain_status",
  "domain_status_changed",
] as const;

function WhoisStructured({
  data,
  labels,
}: {
  data: Record<string, unknown>;
  labels: Record<string, string>;
}) {
  return (
    <div className="grid gap-2">
      {STRUCTURED_KEYS.map((key) => {
        const raw = data[key];
        if (raw === undefined || raw === null) return null;

        let display: string;
        if (key === "expiry_date" || key === "checked_at") {
          display = fmtDateTime(raw as string);
        } else if (typeof raw === "boolean") {
          display = raw ? "Yes" : "No";
        } else {
          display = String(raw);
        }

        return <WhoisRow key={key} label={labels[key] ?? key} value={display} />;
      })}
    </div>
  );
}

function WhoisRaw({ data }: { data: Record<string, string | string[]> }) {
  return (
    <div className="grid gap-2">
      {Object.entries(data).map(([k, v]) => (
        <WhoisRow key={k} label={k} value={Array.isArray(v) ? v.join("\n") : v} />
      ))}
    </div>
  );
}
