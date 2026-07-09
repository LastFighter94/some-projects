export type DateRangePreset = "1h" | "24h" | "7d" | "30d" | "custom";

export const DATE_PRESET_LABELS: Record<DateRangePreset, string> = {
  "1h": "Last hour",
  "24h": "Last 24h",
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  custom: "Custom",
};

const PRESET_TO_MS: Record<Exclude<DateRangePreset, "custom">, number> = {
  "1h": 60 * 60 * 1000,
  "24h": 24 * 60 * 60 * 1000,
  "7d": 7 * 24 * 60 * 60 * 1000,
  "30d": 30 * 24 * 60 * 60 * 1000,
};

export function rangeForPreset(
  preset: Exclude<DateRangePreset, "custom">,
  now: Date = new Date(),
): { from: string; to: string } {
  const fromMs = now.getTime() - PRESET_TO_MS[preset];
  return {
    from: new Date(fromMs).toISOString(),
    to: now.toISOString(),
  };
}

/** Допуск 30 секунд, чтобы матчить пресет даже если время чуть ушло. */
const MATCH_TOLERANCE_MS = 30 * 1000;

export function detectPreset(
  from: string | undefined,
  to: string | undefined,
  now: Date = new Date(),
): DateRangePreset {
  if (!from && !to) return "24h";
  if (!from || !to) return "custom";
  const fromMs = Date.parse(from);
  const toMs = Date.parse(to);
  if (!Number.isFinite(fromMs) || !Number.isFinite(toMs)) return "custom";

  const nowMs = now.getTime();

  for (const preset of ["1h", "24h", "7d", "30d"] as const) {
    const expectedFrom = nowMs - PRESET_TO_MS[preset];
    if (
      Math.abs(toMs - nowMs) < MATCH_TOLERANCE_MS &&
      Math.abs(fromMs - expectedFrom) < MATCH_TOLERANCE_MS
    ) {
      return preset;
    }
  }
  return "custom";
}

/**
 * Преобразует ISO строку в значение для <input type="datetime-local">
 * (нужен формат "YYYY-MM-DDTHH:mm" в локальном времени).
 */
export function toDateTimeLocalValue(iso: string | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n: number) => n.toString().padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function fromDateTimeLocalValue(value: string): string | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString();
}
