export function prettyFilterName(name: string): string {
  return name
    .split("_")
    .map((p) => (p.length === 0 ? p : p[0].toUpperCase() + p.slice(1)))
    .join(" ");
}

export function formatDailyLimit(value: number): string {
  if (value === 0) return "No limit";
  return new Intl.NumberFormat("en-US").format(value);
}
