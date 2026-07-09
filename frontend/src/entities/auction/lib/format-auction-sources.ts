/**
 * Compact display label for a row in domains/dropcatch tables:
 *   ["aftermarket"]                    -> "Aftermarket.pl"
 *   ["aftermarket", "namebio"]         -> "Aftermarket.pl + 1"
 *   []                                 -> ""
 *
 * `names` maps a backend source code (e.g. "aftermarket") to a human-readable
 * name from `GET /auction-sources`. When a code is missing, the code itself is
 * used as the fallback label.
 */
export function formatAuctionSourcesLabel(
  codes: readonly string[] | null | undefined,
  names: Map<string, string> | null | undefined,
): string {
  if (!codes || codes.length === 0) return "";

  const labels = Array.from(new Set(codes.map((code) => names?.get(code) ?? code))).sort((a, b) =>
    a.localeCompare(b),
  );

  if (labels.length === 0) return "";
  const first = labels[0];
  if (first == null) return "";
  if (labels.length === 1) return first;
  return `${first} + ${labels.length - 1}`;
}
