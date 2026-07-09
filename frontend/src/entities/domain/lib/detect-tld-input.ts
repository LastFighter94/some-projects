const TLD_RE = /^[a-z\d]{2,10}$/i;

/**
 * If `value` contains 2+ comma-separated TLD-like tokens, returns them
 * as a normalised array (lowercase, no leading dots). Otherwise returns `null`.
 */
export function detectTldInput(value: string): string[] | null {
  const parts = value.split(",").map((s) => s.trim().replace(/^\./, "").toLowerCase());

  if (parts.length < 2) return null;
  if (parts.some((p) => !p || !TLD_RE.test(p))) return null;

  return parts;
}
