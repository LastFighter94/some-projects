import { EMPTY_STATS_CHART_POINT } from "@/api/stats/models/stats-chart-point.model.ts";
import { apiRequest } from "@/lib/api/client";
import { API, MOCK_MODE } from "@/lib/api/config";
import { abortableDelay } from "@/lib/abortable-delay";
import { addDays } from "@/lib/calendar-utils";

export type StatsPeriod = "7d" | "30d" | "2mo" | "1y";

export type StatsDateRange = {
  from: string;
  to: string;
};

export type StatsTimeseriesPoint = {
  clicks: number;

  /** ISO Date
   * @example 2026-05-25T00:00:00Z */
  day: string;

  installs: number;
  opens: number;
  push_subscriptions: number;
  unique_visitors: number;
  registrations: number;
  deposits: number;
};

export type StatsTimeseriesResponse = {
  points: StatsTimeseriesPoint[];
};

export type StatsTotalsResponse = {
  clicks: number;
  installs: number;
};

export type StatsQueryParams = {
  pwa_id?: number;
  from?: string;
  to?: string;
  country?: string;
  domain_id?: number;
  tag?: string;
};

const PERIOD_DAYS: Record<StatsPeriod, number> = {
  "7d": 7,
  "30d": 30,
  "2mo": 60,
  "1y": 365,
};

export function formatIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** `YYYY-MM-DD` или ISO datetime → `YYYY-MM-DD` (без сдвига по TZ). */
function normalizeStatsDay(isoDay: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(isoDay);
  if (match) {
    return `${match[1]}-${match[2]}-${match[3]}`;
  }
  const parsed = new Date(isoDay);
  if (!Number.isNaN(parsed.getTime())) {
    return formatIsoDate(parsed);
  }
  return isoDay;
}

export function getDateRangeForDays(days: number): StatsDateRange {
  const to = new Date();
  const from = new Date();
  from.setDate(to.getDate() - (days - 1));
  return { from: formatIsoDate(from), to: formatIsoDate(to) };
}

export function getDateRangeForPeriod(period: StatsPeriod): StatsDateRange {
  return getDateRangeForDays(PERIOD_DAYS[period]);
}

export function formatStatsDisplayDate(isoDay: string): string {
  const normalized = normalizeStatsDay(isoDay);
  const [year, month, day] = normalized.split("-");
  if (!year || !month || !day) return isoDay;
  return `${day}.${month}.${year}`;
}

export function formatStatsChartLabel(isoDay: string): string {
  const normalized = normalizeStatsDay(isoDay);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(normalized);
  if (!match) return isoDay;
  const date = new Date(
    Number(match[1]),
    Number(match[2]) - 1,
    Number(match[3]),
  );
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function enumerateDays(from: string, to: string): string[] {
  const days: string[] = [];
  let cursor = new Date(`${from}T12:00:00`);
  const end = new Date(`${to}T12:00:00`);

  while (cursor <= end) {
    days.push(formatIsoDate(cursor));
    cursor = addDays(cursor, 1);
  }

  return days;
}

function mockTimeseries(params: StatsQueryParams): StatsTimeseriesResponse {
  const seed = params.pwa_id ?? 1;
  const days = enumerateDays(
    params.from ?? formatIsoDate(new Date()),
    params.to ?? formatIsoDate(new Date()),
  );

  const points = days.map((day, index) => {
    const wave =
      12 +
      18 * Math.abs(Math.sin((index + seed) / 2.1)) +
      8 * Math.abs(Math.sin((index + seed) / 5.3 + 1));
    const clicks = Math.max(0, Math.round(wave + index * 0.15));
    const installs = Math.max(
      0,
      Math.round(clicks * (0.42 + 0.1 * Math.sin((index + seed) / 3.2))),
    );

    return { ...EMPTY_STATS_CHART_POINT, day, clicks, installs };
  });

  return { points };
}

function mockTotals(points: StatsTimeseriesPoint[]): StatsTotalsResponse {
  return points.reduce(
    (acc, point) => ({
      clicks: acc.clicks + point.clicks,
      installs: acc.installs + point.installs,
    }),
    { clicks: 0, installs: 0 },
  );
}

function normalizeTimeseriesPoint(
  raw: Partial<StatsTimeseriesPoint> | null | undefined,
): StatsTimeseriesPoint | null {
  if (!raw?.day) return null;
  return {
    day: normalizeStatsDay(raw.day),
    clicks: Number(raw.clicks) || 0,
    installs: Number(raw.installs) || 0,
    deposits: Number(raw.deposits) || 0,
    opens: Number(raw.opens) || 0,
    push_subscriptions: Number(raw.push_subscriptions) || 0,
    registrations: Number(raw.registrations) || 0,
    unique_visitors: Number(raw.unique_visitors) || 0,
  };
}

function normalizeTimeseriesResponse(
  raw: StatsTimeseriesResponse | null | undefined,
): StatsTimeseriesResponse {
  const points = Array.isArray(raw?.points) ? raw.points : [];
  return {
    points: points
      .map((point) => normalizeTimeseriesPoint(point))
      .filter((point): point is StatsTimeseriesPoint => point !== null),
  };
}

function normalizeTotalsResponse(
  raw: StatsTotalsResponse | null | undefined,
): StatsTotalsResponse {
  return {
    clicks: Number(raw?.clicks) || 0,
    installs: Number(raw?.installs) || 0,
  };
}

export async function getStatsTimeseries(
  params: StatsQueryParams,
  signal?: AbortSignal,
): Promise<StatsTimeseriesResponse> {
  if (MOCK_MODE) {
    await abortableDelay(120, signal);
    return mockTimeseries(params);
  }

  const data = await apiRequest<StatsTimeseriesResponse>(API.statsTimeseries, {
    params,
    signal,
  });
  return normalizeTimeseriesResponse(data);
}

export async function getStatsTotals(
  params: StatsQueryParams,
  signal?: AbortSignal,
): Promise<StatsTotalsResponse> {
  if (MOCK_MODE) {
    await abortableDelay(80, signal);
    return mockTotals(mockTimeseries(params).points);
  }

  const data = await apiRequest<StatsTotalsResponse>(API.statsTotals, {
    params,
    signal,
  });
  return normalizeTotalsResponse(data);
}
