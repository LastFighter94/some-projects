import { useEffect, useMemo, useState } from "react";
import { Card, CardContent } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button";
import { Text } from "@/shared/ui/typography/text";
import { StatCard, fmtNumber } from "@/shared/ui/dashboard";
import {
  KNOWN_FILTER_NAMES,
  sumCallsByFilter,
  TIME_CONST,
  uniqueFilters,
} from "@/entities/api-usage";
import { useApiUsageHourlyQuery } from "@/features/api-usage-admin/model/queries";

const HOUR_MS = TIME_CONST.HOUR_MS;
const DAY_MS = TIME_CONST.DAY_MS;

function filterTitle(name: string): string {
  return name
    .split("_")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

function hourSnapMs(): number {
  const t = Date.now();
  return t - (t % HOUR_MS);
}

export function ApiUsageSummary() {
  const [nowMs, setNowMs] = useState<number>(hourSnapMs);

  useEffect(() => {
    const id = setInterval(() => {
      const next = hourSnapMs();
      setNowMs((prev) => (prev === next ? prev : next));
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  // Align all windows to UTC day boundaries so that legacy daily-bucketed
  // points (stored at `T00:00:00Z`, per the API docs) are reliably included.
  // - today:   [startOfTodayUtc, nowMs + 1h)
  // - 24h:     previous full UTC day                  → [startOfTodayUtc - 1d, startOfTodayUtc)
  // - 7d:      last 7 UTC days incl. today            → [startOfTodayUtc - 6d, nowMs + 1h)
  const todayStartMs = useMemo(() => {
    const d = new Date(nowMs);
    d.setUTCHours(0, 0, 0, 0);
    return d.getTime();
  }, [nowMs]);

  const params = useMemo(() => {
    const since = new Date(todayStartMs - 6 * DAY_MS).toISOString();
    const until = new Date(nowMs + HOUR_MS).toISOString();
    return { since, until };
  }, [todayStartMs, nowMs]);

  const query = useApiUsageHourlyQuery(params);

  const buckets = useMemo(() => {
    if (!query.data) return null;

    const upperMs = nowMs + HOUR_MS;
    const today = sumCallsByFilter(query.data, todayStartMs, upperMs);
    const yesterday = sumCallsByFilter(query.data, todayStartMs - DAY_MS, todayStartMs);
    const last7d = sumCallsByFilter(query.data, todayStartMs - 6 * DAY_MS, upperMs);

    return { today, yesterday, last7d };
  }, [query.data, nowMs, todayStartMs]);

  const knownInData = useMemo(() => {
    const fromApi = query.data ? uniqueFilters(query.data) : [];
    const set = new Set<string>([...KNOWN_FILTER_NAMES, ...fromApi]);
    return Array.from(set).sort();
  }, [query.data]);

  if (query.isError) {
    return (
      <Card className="border-destructive/30 bg-destructive/5 py-3">
        <CardContent className="flex items-center justify-between gap-3">
          <Text variant="danger" size="sm">
            {query.error instanceof Error ? query.error.message : "Failed to load API usage"}
          </Text>
          <Button variant="outline" size="sm" onClick={() => void query.refetch()}>
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <header className="flex items-end justify-between gap-3 flex-wrap">
        <div className="flex flex-col gap-1.5">
          <Text size="xl" weight="semibold" className="leading-none tracking-tight">
            API usage
          </Text>
          <Text size="sm" variant="secondary" className="leading-tight">
            External API calls per filter — today (UTC), yesterday, last 7d.
          </Text>
        </div>
      </header>

      <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {knownInData.map((filter) => {
          const today = buckets?.today.get(filter) ?? null;
          const yesterday = buckets?.yesterday.get(filter) ?? null;
          const week = buckets?.last7d.get(filter) ?? null;

          return (
            <StatCard
              key={filter}
              label={filterTitle(filter)}
              value={today}
              hint={`Yesterday: ${fmtNumber(yesterday)} · 7d: ${fmtNumber(week)}`}
              isLoading={query.isPending}
            />
          );
        })}
      </div>
    </div>
  );
}
