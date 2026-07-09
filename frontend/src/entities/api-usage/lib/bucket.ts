import type { ApiUsageHourlyPoint } from "../model/types";

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

function floorHourUtc(date: Date): Date {
  const d = new Date(date);
  d.setUTCMinutes(0, 0, 0);
  return d;
}

function floorDayUtc(date: Date): Date {
  const d = new Date(date);
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

/**
 * Build a continuous hourly time axis between `since` and `until` (UTC).
 * Returns ISO strings normalized to the hour start.
 */
export function hourlyAxis(since: string | Date, until: string | Date): string[] {
  const start = floorHourUtc(new Date(since)).getTime();
  const end = floorHourUtc(new Date(until)).getTime();
  const out: string[] = [];
  for (let t = start; t <= end; t += HOUR_MS) {
    out.push(new Date(t).toISOString());
  }
  return out;
}

/**
 * Build a continuous daily time axis between `since` and `until` (UTC).
 */
export function dailyAxis(since: string | Date, until: string | Date): string[] {
  const start = floorDayUtc(new Date(since)).getTime();
  const end = floorDayUtc(new Date(until)).getTime();
  const out: string[] = [];
  for (let t = start; t <= end; t += DAY_MS) {
    out.push(new Date(t).toISOString());
  }
  return out;
}

function bucketKey(point: ApiUsageHourlyPoint, granularity: "hour" | "day"): string {
  const d = new Date(point.hour);
  if (granularity === "day") {
    return floorDayUtc(d).toISOString();
  }
  return floorHourUtc(d).toISOString();
}

/**
 * Sum hourly points into daily buckets (UTC).
 * Provider/filter values are preserved per-bucket.
 */
export function aggregateDaily(points: ApiUsageHourlyPoint[]): ApiUsageHourlyPoint[] {
  const acc = new Map<string, ApiUsageHourlyPoint>();
  for (const p of points) {
    const dayIso = bucketKey(p, "day");
    const key = `${dayIso}|${p.filter_name}|${p.provider}`;
    const existing = acc.get(key);
    if (existing) {
      existing.calls += p.calls;
    } else {
      acc.set(key, {
        filter_name: p.filter_name,
        provider: p.provider,
        hour: dayIso,
        calls: p.calls,
      });
    }
  }
  return Array.from(acc.values()).sort((a, b) => a.hour.localeCompare(b.hour));
}

/**
 * Normalize an ISO timestamp into the canonical form produced by
 * `Date.prototype.toISOString` (always with `.000Z`). Backend may emit hours
 * without fractional seconds (`"2026-05-21T00:00:00Z"`); the chart axis is
 * built via `toISOString()`, so we re-stringify here to keep keys aligned.
 */
function canonicalBucket(iso: string): string {
  return new Date(iso).toISOString();
}

/**
 * Pivot points into `{ bucket, [provider]: calls }` rows for stacked area charts.
 * `bucket` is the ISO timestamp at the start of the hour/day.
 */
export function pivotByProvider(
  points: ApiUsageHourlyPoint[],
  axis: string[],
): Array<Record<string, number | string>> {
  const providers = new Set<string>();
  for (const p of points) providers.add(p.provider || "default");

  const byBucket = new Map<string, Record<string, number>>();
  for (const p of points) {
    const provider = p.provider || "default";
    const bucket = canonicalBucket(p.hour);
    const row = byBucket.get(bucket) ?? {};
    row[provider] = (row[provider] ?? 0) + p.calls;
    byBucket.set(bucket, row);
  }

  return axis.map((bucket) => {
    const row: Record<string, number | string> = { bucket };
    const data = byBucket.get(canonicalBucket(bucket)) ?? {};
    for (const provider of providers) {
      row[provider] = data[provider] ?? 0;
    }
    return row;
  });
}

/**
 * Pivot points into `{ bucket, [filter_name]: calls }` rows for stacked area
 * across all filters (provider is summed away).
 */
export function pivotByFilter(
  points: ApiUsageHourlyPoint[],
  axis: string[],
): Array<Record<string, number | string>> {
  const filters = new Set<string>();
  for (const p of points) filters.add(p.filter_name);

  const byBucket = new Map<string, Record<string, number>>();
  for (const p of points) {
    const bucket = canonicalBucket(p.hour);
    const row = byBucket.get(bucket) ?? {};
    row[p.filter_name] = (row[p.filter_name] ?? 0) + p.calls;
    byBucket.set(bucket, row);
  }

  return axis.map((bucket) => {
    const row: Record<string, number | string> = { bucket };
    const data = byBucket.get(canonicalBucket(bucket)) ?? {};
    for (const filter of filters) {
      row[filter] = data[filter] ?? 0;
    }
    return row;
  });
}

/**
 * Sum calls per filter_name over a sub-window starting at `windowSinceMs` (inclusive)
 * up to `windowUntilMs` (exclusive). Times are compared in UTC millis.
 */
export function sumCallsByFilter(
  points: ApiUsageHourlyPoint[],
  windowSinceMs: number,
  windowUntilMs: number,
): Map<string, number> {
  const out = new Map<string, number>();
  for (const p of points) {
    const t = new Date(p.hour).getTime();
    if (t < windowSinceMs || t >= windowUntilMs) continue;
    out.set(p.filter_name, (out.get(p.filter_name) ?? 0) + p.calls);
  }
  return out;
}

/**
 * Sorted unique filter names in `points` (alphabetical).
 */
export function uniqueFilters(points: ApiUsageHourlyPoint[]): string[] {
  const set = new Set<string>();
  for (const p of points) set.add(p.filter_name);
  return Array.from(set).sort();
}

/**
 * Sorted unique providers in `points` (alphabetical). Empty provider becomes "default".
 */
export function uniqueProviders(points: ApiUsageHourlyPoint[]): string[] {
  const set = new Set<string>();
  for (const p of points) set.add(p.provider || "default");
  return Array.from(set).sort();
}

export const TIME_CONST = { HOUR_MS, DAY_MS };
