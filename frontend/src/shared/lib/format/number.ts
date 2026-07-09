type NumLike = number | string | null | undefined;

function toNumber(value: NumLike): number | null {
  if (value == null) return null;
  if (typeof value === "number") return Number.isFinite(value) ? value : null;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") return null;
    const n = Number(trimmed);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

const compactFmt = new Intl.NumberFormat("en", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const fullFmt = new Intl.NumberFormat("en");

/**
 * Компактный формат больших чисел: 12.3K, 1.2M, 3B.
 * Возвращает fallback (по умолчанию "—") для невалидных значений.
 */
export function fmtCompactNumber(value: NumLike, fallback = "—"): string {
  const n = toNumber(value);
  if (n === null) return fallback;
  if (Math.abs(n) < 1000) return fullFmt.format(n);
  return compactFmt.format(n);
}

/**
 * Полный формат с разделителями тысяч: 12,345.
 */
export function fmtNumber(value: NumLike, fallback = "—"): string {
  const n = toNumber(value);
  if (n === null) return fallback;
  return fullFmt.format(n);
}
