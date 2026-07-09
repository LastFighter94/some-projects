import { useEffect, useState } from "react";

import { getDashboardOverview } from "@/entities/dashboard/model/api";
import type { DashboardOverviewDto, MainDashboardPeriod } from "@/entities/dashboard/model/types";
import { useMainDashboardStore } from "@/entities/dashboard/model/main-dashboard.store";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { StatCard, fmtNumber } from "@/shared/ui/dashboard";
import { Text } from "@/shared/ui/typography/text";

async function fetchOverview(period: MainDashboardPeriod): Promise<DashboardOverviewDto> {
  return getDashboardOverview(period);
}

type StatDef = {
  key: keyof Omit<DashboardOverviewDto, "period">;
  label: string;
  hint: string;
};

const STAT_DEFS: StatDef[] = [
  { key: "active_domains", label: "Active", hint: "Not in blacklist" },
  { key: "blacklist", label: "Blacklist", hint: "Blocked domains" },
  { key: "monitoring", label: "Monitoring", hint: "Under monitoring" },
  { key: "in_check_queue", label: "In queue", hint: "Pending checks (live)" },
  { key: "free", label: "Free", hint: "Available to register" },
  { key: "backorder", label: "Backorder", hint: "Pending delete + redemption" },
  { key: "auction", label: "Auction", hint: "Found on auction (live)" },
  { key: "for_sale", label: "For sale", hint: "Listed for sale" },
  { key: "pending_delete", label: "Pending delete", hint: "About to be released" },
  { key: "redemption", label: "Redemption", hint: "In redemption period" },
  { key: "not_match", label: "Not match", hint: "WHOIS not_match / no_match (live)" },
  { key: "ns_error", label: "NS Error", hint: "NSError / NSUndefined — no NS records (live)" },
];

export function DashboardOverviewSection() {
  const period = useMainDashboardStore((s) => s.period);

  const [data, setData] = useState<DashboardOverviewDto | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setIsLoading(true);
      setError(null);
      try {
        const payload = await fetchOverview(period);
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
  }, [period]);

  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <Text size="md" weight="semibold" className="leading-none tracking-tight">
          Overview
        </Text>
        <Text size="xs" variant="muted" className="leading-tight">
          Key metrics across the entire domain database.
        </Text>
      </div>

      {error ? (
        <Card className="border-destructive/30 bg-destructive/5 py-3">
          <CardContent>
            <Text variant="danger" size="sm">
              {error}
            </Text>
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-3">
          <StatCard
            label="Total domains"
            value={data?.total_domains}
            hint={
              data
                ? `${fmtNumber(data.active_domains)} active · ${fmtNumber(data.blacklist)} blacklisted`
                : "All domains in the system"
            }
            isLoading={isLoading}
            size="hero"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {STAT_DEFS.map((s) => (
              <StatCard
                key={s.key}
                label={s.label}
                value={data?.[s.key]}
                hint={s.hint}
                isLoading={isLoading}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
