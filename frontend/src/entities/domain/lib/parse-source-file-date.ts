/**
 * URL for opening the crawler source in the browser.
 */
export function normalizeCrawlerSourceUrl(raw: string): string {
  const t = raw.trim();
  if (!t) return t;
  const lower = t.toLowerCase();
  if (lower.startsWith("http://") || lower.startsWith("https://")) return t;
  return `https://${t}`;
}

function isValidCalendarDate(y: number, mo: number, d: number): boolean {
  if (!Number.isFinite(y) || !Number.isFinite(mo) || !Number.isFinite(d)) return false;
  if (mo < 1 || mo > 12 || d < 1 || d > 31) return false;
  const dt = new Date(y, mo - 1, d);
  return dt.getFullYear() === y && dt.getMonth() === mo - 1 && dt.getDate() === d;
}

/**
 * Best-effort date extraction from an upload file name (Ahrefs export, etc.).
 */
export function parseExportDateFromFileName(name: string): Date | null {
  if (!name.trim()) return null;

  const iso = name.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    const y = Number(iso[1]);
    const m = Number(iso[2]);
    const d = Number(iso[3]);
    if (isValidCalendarDate(y, m, d)) return new Date(y, m - 1, d);
  }

  const dmy = name.match(/(\d{2})\.(\d{2})\.(\d{4})/);
  if (dmy) {
    const d = Number(dmy[1]);
    const m = Number(dmy[2]);
    const y = Number(dmy[3]);
    if (isValidCalendarDate(y, m, d)) return new Date(y, m - 1, d);
  }

  const re8 = /\d{8}/g;
  let match: RegExpExecArray | null;
  while ((match = re8.exec(name)) !== null) {
    const s = match[0];
    const y = Number(s.slice(0, 4));
    const m = Number(s.slice(4, 6));
    const d = Number(s.slice(6, 8));
    if (isValidCalendarDate(y, m, d)) return new Date(y, m - 1, d);
  }

  return null;
}
