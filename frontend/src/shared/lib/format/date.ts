type DateLike = string | number | Date | null | undefined;

function toDate(value: DateLike): Date | null {
  if (value == null) return null;

  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }

  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

const dtDate = new Intl.DateTimeFormat("sv-SE", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

const dtDateTime = new Intl.DateTimeFormat("sv-SE", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

const dtShortEn = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function fmtDate(value: DateLike, fallback = "-"): string {
  const d = toDate(value);
  if (!d) return fallback;
  return dtDate.format(d);
}

export function fmtDateTime(value: DateLike, fallback = "-"): string {
  const d = toDate(value);
  if (!d) return fallback;
  return dtDateTime.format(d).replace(" ", " / ");
}

/** Короткий формат для дашбордов: "14 Apr, 12:00" */
export function fmtShortEn(value: DateLike, fallback = "-"): string {
  const d = toDate(value);
  if (!d) return fallback;
  return dtShortEn.format(d).replace(" at ", ", ");
}

/**
 * Для сортировки в ag-grid: возвращает timestamp, либо null.
 * Можно использовать в comparator / valueGetter.
 */
export function toTimestamp(value: DateLike): number | null {
  const d = toDate(value);
  return d ? d.getTime() : null;
}

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

const RELATIVE_THRESHOLDS: Array<{ unit: Intl.RelativeTimeFormatUnit; ms: number }> = [
  { unit: "year", ms: 365 * 24 * 60 * 60 * 1000 },
  { unit: "month", ms: 30 * 24 * 60 * 60 * 1000 },
  { unit: "week", ms: 7 * 24 * 60 * 60 * 1000 },
  { unit: "day", ms: 24 * 60 * 60 * 1000 },
  { unit: "hour", ms: 60 * 60 * 1000 },
  { unit: "minute", ms: 60 * 1000 },
  { unit: "second", ms: 1000 },
];

/**
 * Относительное время: «3 weeks ago», «in 14 days», «just now».
 * Возвращает пустую строку для невалидных значений.
 */
export function fmtRelative(value: DateLike, now: Date = new Date()): string {
  const d = toDate(value);
  if (!d) return "";

  const diffMs = d.getTime() - now.getTime();
  const absMs = Math.abs(diffMs);

  if (absMs < 45 * 1000) return "just now";

  for (const { unit, ms } of RELATIVE_THRESHOLDS) {
    if (absMs >= ms) {
      const v = Math.round(diffMs / ms);
      return rtf.format(v, unit);
    }
  }

  return rtf.format(Math.round(diffMs / 1000), "second");
}
