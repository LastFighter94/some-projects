export type StatusTone = "amber" | "rose" | "emerald" | "violet" | "neutral";

/** Полный класс для крошечной точки-индикатора рядом с eyebrow-лейблом. */
export const statusDotClass: Record<StatusTone, string> = {
  amber: "bg-amber-500",
  rose: "bg-rose-500",
  emerald: "bg-emerald-500",
  violet: "bg-violet-500",
  neutral: "bg-muted-foreground/40",
};

export function fmtNumber(v: number | null | undefined): string {
  return typeof v === "number" && Number.isFinite(v)
    ? new Intl.NumberFormat("en-US").format(v)
    : "—";
}

export function fmtDelta(v: number | null | undefined): string {
  if (typeof v !== "number" || !Number.isFinite(v)) return "";
  const sign = v > 0 ? "+" : "";
  return `${sign}${new Intl.NumberFormat("en-US").format(v)}`;
}
