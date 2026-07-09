export const SCROLL_HIDE =
  "[scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden";

export function formatIosRating(value: number): string {
  return value.toFixed(1).replace(".", ",");
}

export function formatIosRatingCount(count: number): string {
  if (count <= 0) return "0";
  if (count >= 1_000_000)
    return `${(count / 1_000_000).toFixed(1).replace(".0", "")}M`;
  if (count >= 1_000) return `${Math.round(count / 1_000)}K`;
  return count.toLocaleString();
}

export function formatGpRating(value: number): string {
  return value.toFixed(1);
}

export function formatGpReviewCount(count: number): string {
  if (count <= 0) return "0";
  if (count >= 1_000_000) {
    const m = count / 1_000_000;
    return `${m.toFixed(2).replace(/\.?0+$/, "")} million`;
  }
  if (count >= 1_000) {
    const k = count / 1_000;
    return `${k.toFixed(1).replace(/\.0$/, "")} thousand`;
  }
  return count.toLocaleString();
}

export function reviewInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase();
}
