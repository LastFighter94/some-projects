import { useEffect } from "react";

import { getAllDomainsDashboard } from "@/entities/dashboard/model/api";
import { useDomainsStatsStore } from "@/entities/stats/model/domainsStats.store";
import { fmtShortEn } from "@/shared/lib/format/date";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { PeriodMeta, StatCard, fmtNumber } from "@/shared/ui/dashboard";
import { Text } from "@/shared/ui/typography/text";

export const CommonStatistics = () => {
  const totalDomains = useDomainsStatsStore((s) => s.totalDomains);
  const parsersTotal = useDomainsStatsStore((s) => s.parsersTotal);
  const parsersActive = useDomainsStatsStore((s) => s.parsersActive);
  const domainsLast24h = useDomainsStatsStore((s) => s.domainsLast24h);
  const auctionsCount = useDomainsStatsStore((s) => s.auctionsCount);
  const auctionsLast24h = useDomainsStatsStore((s) => s.auctionsLast24h);
  const periodFrom = useDomainsStatsStore((s) => s.periodFrom);
  const periodTo = useDomainsStatsStore((s) => s.periodTo);
  const isLoading = useDomainsStatsStore((s) => s.isLoading);
  const error = useDomainsStatsStore((s) => s.error);

  const setStats = useDomainsStatsStore((s) => s.setStats);
  const setLoading = useDomainsStatsStore((s) => s.setLoading);
  const setError = useDomainsStatsStore((s) => s.setError);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);
      try {
        const payload = await getAllDomainsDashboard();
        if (!cancelled) {
          setStats({
            totalDomains: payload.total_domains,
            parsersTotal: payload.parsers.total,
            parsersActive: payload.parsers.active,
            domainsLast24h: payload.parsers.domains_found_24h,
            auctionsCount: payload.auctions?.count ?? null,
            auctionsLast24h: payload.auctions?.last_24h ?? null,
            periodFrom: payload.period?.from ?? null,
            periodTo: payload.period?.to ?? null,
          });
        }
      } catch (e) {
        if (!cancelled) setError(getErrorMessage(e));
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [setStats, setLoading, setError]);

  const periodSecondary =
    periodFrom && periodTo ? `${fmtShortEn(periodFrom)} → ${fmtShortEn(periodTo)}` : undefined;

  const activePct =
    parsersTotal != null && parsersActive != null && parsersTotal > 0
      ? Math.round((parsersActive / parsersTotal) * 100)
      : null;

  const parsersHint =
    parsersTotal != null && parsersActive != null
      ? `${fmtNumber(parsersActive)} active${activePct != null ? ` · ${activePct}%` : ""}`
      : "Parsers in the system";

  const auctionsHint =
    auctionsLast24h != null
      ? `${fmtNumber(auctionsLast24h)} in last 24h`
      : "Domains with active auctions";

  return (
    <div className="flex flex-col gap-4">
      {error ? (
        <Card className="border-destructive/30 bg-destructive/5 py-3">
          <CardContent>
            <Text variant="danger" size="sm">
              {error}
            </Text>
          </CardContent>
        </Card>
      ) : null}

      <header className="flex items-end justify-between gap-3 flex-wrap">
        <div className="flex flex-col gap-1.5">
          <Text size="xl" weight="semibold" className="leading-none tracking-tight">
            Overview
          </Text>
          <Text size="sm" variant="secondary" className="leading-tight">
            Domain inventory and parser activity.
          </Text>
        </div>
        <PeriodMeta primary="Last 24 hours" secondary={periodSecondary} />
      </header>

      <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="Total domains"
          value={totalDomains}
          hint="All domains in the system"
          isLoading={isLoading}
          size="hero"
        />
        <StatCard label="Parsers" value={parsersTotal} hint={parsersHint} isLoading={isLoading} />
        <StatCard
          label="On auction"
          value={auctionsCount}
          hint={auctionsHint}
          isLoading={isLoading}
        />
        <StatCard
          label="Found · 24h"
          value={domainsLast24h}
          hint="Discovered by parsers"
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};
