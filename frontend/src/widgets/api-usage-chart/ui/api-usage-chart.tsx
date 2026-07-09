import { useEffect, useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { Card, CardContent } from "@/shared/ui/kit/card";
import { Button } from "@/shared/ui/kit/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import { Loader } from "@/shared/ui/loader/loader";
import { Text } from "@/shared/ui/typography/text";
import { cn } from "@/shared/lib/utils";
import { fmtNumber } from "@/shared/ui/dashboard";
import { fmtShortEn } from "@/shared/lib/format/date";
import {
  aggregateDaily,
  dailyAxis,
  hourlyAxis,
  KNOWN_FILTER_NAMES,
  pivotByFilter,
  pivotByProvider,
  TIME_CONST,
  uniqueFilters,
  uniqueProviders,
} from "@/entities/api-usage";
import { useApiUsageHourlyQuery } from "@/features/api-usage-admin/model/queries";

const DAY_MS = TIME_CONST.DAY_MS;
const HOUR_MS = TIME_CONST.HOUR_MS;

function hourSnapMs(): number {
  const t = Date.now();
  return t - (t % HOUR_MS);
}

const CHART_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
];

type RangeKey = "24h" | "7d" | "30d" | "90d";

const RANGES: Array<{ key: RangeKey; label: string; days: number }> = [
  { key: "24h", label: "Last 24h", days: 1 },
  { key: "7d", label: "Last 7d", days: 7 },
  { key: "30d", label: "Last 30d", days: 30 },
  { key: "90d", label: "Last 90d", days: 90 },
];

const ALL_FILTERS_VALUE = "__all__";

function filterTitle(name: string): string {
  return name
    .split("_")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

function colorFor(index: number): string {
  return CHART_COLORS[index % CHART_COLORS.length];
}

export function ApiUsageChart() {
  const [rangeKey, setRangeKey] = useState<RangeKey>("7d");
  const [filterValue, setFilterValue] = useState<string>(ALL_FILTERS_VALUE);
  const [nowMs, setNowMs] = useState<number>(hourSnapMs);

  useEffect(() => {
    const id = setInterval(() => {
      const next = hourSnapMs();
      setNowMs((prev) => (prev === next ? prev : next));
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  const range = RANGES.find((r) => r.key === rangeKey) ?? RANGES[1];
  // Anything beyond 24h is rendered as daily buckets. Hourly granularity for
  // >1d only makes sense if backend has truly hourly data — but legacy entries
  // sit at `T00:00:00Z`, so an hourly axis is mostly empty with single spikes.
  const isDaily = range.days > 1;

  const params = useMemo(() => {
    const since = new Date(nowMs - range.days * DAY_MS).toISOString();
    const until = new Date(nowMs + HOUR_MS).toISOString();
    return {
      since,
      until,
      ...(filterValue !== ALL_FILTERS_VALUE ? { filter: filterValue } : {}),
    };
  }, [range.days, filterValue, nowMs]);

  const query = useApiUsageHourlyQuery(params);

  const filtersInData = useMemo(() => {
    const inApi = query.data ? uniqueFilters(query.data) : [];
    const set = new Set<string>([...KNOWN_FILTER_NAMES, ...inApi]);
    return Array.from(set).sort();
  }, [query.data]);

  const { chartData, series } = useMemo(() => {
    if (!query.data) return { chartData: [], series: [] as string[] };

    const points = isDaily ? aggregateDaily(query.data) : query.data;
    const axis = isDaily
      ? dailyAxis(params.since, params.until)
      : hourlyAxis(params.since, params.until);

    if (filterValue === ALL_FILTERS_VALUE) {
      const series = uniqueFilters(points);
      const chartData = pivotByFilter(points, axis);
      return { chartData, series };
    }

    if (filterValue === "whois_monitoring") {
      const series = uniqueProviders(points);
      const chartData = pivotByProvider(points, axis);
      return { chartData, series };
    }

    const chartData = pivotByProvider(points, axis);
    const series = uniqueProviders(points);
    return { chartData, series };
  }, [query.data, params.since, params.until, isDaily, filterValue]);

  const isEmpty =
    !query.isPending &&
    chartData.every((row) => {
      return series.every((s) => (row[s] ?? 0) === 0);
    });

  const formatTick = (iso: string) => {
    if (isDaily) {
      const d = new Date(iso);
      return new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "short",
        timeZone: "UTC",
      }).format(d);
    }
    return new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      hour12: false,
      timeZone: "UTC",
    }).format(new Date(iso));
  };

  return (
    <Card className="rounded-md overflow-hidden pt-0 gap-0">
      <div className="h-[45px] px-4 flex items-center justify-between gap-3 bg-muted/40 border-b">
        <h2 className="text-base font-semibold leading-none">API usage over time</h2>

        <div className="flex items-center gap-2">
          <Select value={filterValue} onValueChange={setFilterValue}>
            <SelectTrigger size="sm" className="h-8 w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_FILTERS_VALUE}>All filters</SelectItem>
              {filtersInData.map((f) => (
                <SelectItem key={f} value={f}>
                  {filterTitle(f)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={rangeKey} onValueChange={(v) => setRangeKey(v as RangeKey)}>
            <SelectTrigger size="sm" className="h-8 w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {RANGES.map((r) => (
                <SelectItem key={r.key} value={r.key}>
                  {r.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <CardContent className="px-4 py-4">
        {query.isPending && !query.data ? (
          <div className="flex h-[320px] items-center justify-center">
            <Loader />
          </div>
        ) : query.isError && !query.data ? (
          <div className="flex flex-col items-start gap-3">
            <Text variant="danger" size="sm">
              {query.error instanceof Error ? query.error.message : "Failed to load API usage"}
            </Text>
            <Button variant="outline" size="sm" onClick={() => void query.refetch()}>
              Retry
            </Button>
          </div>
        ) : isEmpty ? (
          <div className="flex h-[320px] items-center justify-center">
            <Text size="sm" variant="muted">
              No calls in this window.
            </Text>
          </div>
        ) : (
          <div className="h-[340px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              {filterValue === ALL_FILTERS_VALUE ? (
                <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="bucket"
                    tickFormatter={formatTick}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={32}
                    stroke="var(--color-muted-foreground)"
                    fontSize={11}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={48}
                    tickFormatter={(v) => fmtNumber(Number(v))}
                    stroke="var(--color-muted-foreground)"
                    fontSize={11}
                  />
                  <Tooltip
                    content={
                      <ChartTooltip
                        formatBucket={(b) => fmtShortEn(b)}
                        isDaily={isDaily}
                        translateName={(v) => filterTitle(v)}
                      />
                    }
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                    formatter={(value) => (
                      <span className="text-foreground/80">{filterTitle(value)}</span>
                    )}
                  />

                  {series.map((name, idx) => {
                    const color = colorFor(idx);
                    return (
                      <Line
                        key={name}
                        type="monotone"
                        dataKey={name}
                        stroke={color}
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 3 }}
                      />
                    );
                  })}
                </LineChart>
              ) : (
                <AreaChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <defs>
                    {series.map((name, idx) => {
                      const color = colorFor(idx);
                      return (
                        <linearGradient
                          key={name}
                          id={`api-usage-grad-${name}`}
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="5%" stopColor={color} stopOpacity={0.45} />
                          <stop offset="95%" stopColor={color} stopOpacity={0.05} />
                        </linearGradient>
                      );
                    })}
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="bucket"
                    tickFormatter={formatTick}
                    tickLine={false}
                    axisLine={false}
                    minTickGap={32}
                    stroke="var(--color-muted-foreground)"
                    fontSize={11}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={48}
                    tickFormatter={(v) => fmtNumber(Number(v))}
                    stroke="var(--color-muted-foreground)"
                    fontSize={11}
                  />
                  <Tooltip
                    content={<ChartTooltip formatBucket={(b) => fmtShortEn(b)} isDaily={isDaily} />}
                  />
                  <Legend
                    iconType="circle"
                    wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
                    formatter={(value) => <span className="text-foreground/80">{value}</span>}
                  />

                  {series.map((name, idx) => {
                    const color = colorFor(idx);
                    return (
                      <Area
                        key={name}
                        type="monotone"
                        dataKey={name}
                        stackId="usage"
                        stroke={color}
                        fill={`url(#api-usage-grad-${name})`}
                        strokeWidth={1.5}
                      />
                    );
                  })}
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

type TooltipPayloadEntry = {
  name?: string | number;
  value?: number | string;
  color?: string;
  dataKey?: string;
};

type ChartTooltipProps = {
  active?: boolean;
  label?: string;
  payload?: TooltipPayloadEntry[];
  formatBucket: (iso: string) => string;
  isDaily: boolean;
  translateName?: (name: string) => string;
};

function ChartTooltip({
  active,
  label,
  payload,
  formatBucket,
  isDaily,
  translateName,
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0 || !label) return null;

  const total = payload.reduce((sum, entry) => sum + (Number(entry.value) || 0), 0);

  // Sort descending so the largest contributor is on top — matches the user's
  // expectation when scanning the tooltip.
  const sorted = [...payload].sort((a, b) => (Number(b.value) || 0) - (Number(a.value) || 0));

  return (
    <div
      className={cn(
        "rounded-md border bg-popover/95 text-popover-foreground shadow-md px-3 py-2 text-xs",
        "backdrop-blur-sm",
      )}
    >
      <div className="font-medium mb-1">
        {isDaily ? formatBucket(label).split(",")[0] : formatBucket(label)}
        <span className="text-muted-foreground"> · UTC</span>
      </div>
      <ul className="flex flex-col gap-0.5">
        {sorted.map((entry) => {
          const rawName = String(entry.name ?? entry.dataKey ?? "");
          const display = translateName ? translateName(rawName) : rawName;
          const value = Number(entry.value) || 0;
          const pct = total > 0 ? Math.round((value / total) * 1000) / 10 : null;
          return (
            <li
              key={String(entry.dataKey ?? entry.name)}
              className="flex items-center gap-2 min-w-[220px]"
            >
              <span
                aria-hidden
                className="inline-block h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-foreground/80">{display}</span>
              <span className="ml-auto tabular-nums">{fmtNumber(value)}</span>
              {pct !== null ? (
                <span className="text-muted-foreground tabular-nums w-12 text-right">{pct}%</span>
              ) : null}
            </li>
          );
        })}
      </ul>
      {payload.length > 1 ? (
        <div className="mt-1 pt-1 border-t flex items-center justify-between">
          <span className="text-muted-foreground">Total</span>
          <span className="tabular-nums font-medium">{fmtNumber(total)}</span>
        </div>
      ) : null}
    </div>
  );
}
