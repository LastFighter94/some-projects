import type { DomainDetailsDataDto, DomainDetailsFilterResult } from "./types";

export function findLatestFilter(
  details: DomainDetailsDataDto | null,
  filterName: string,
): DomainDetailsFilterResult | null {
  const list = details?.filter_results;
  if (!list) return null;
  const found = list.find((f) => f.filter_name === filterName);
  return found ?? null;
}

export function selectLatestHttpCheck(
  details: DomainDetailsDataDto | null,
): DomainDetailsFilterResult | null {
  return findLatestFilter(details, "http_check");
}

export function selectLatestNsCheck(
  details: DomainDetailsDataDto | null,
): DomainDetailsFilterResult | null {
  return findLatestFilter(details, "ns_check");
}

export function selectNameserversWhoisRaw(details: DomainDetailsDataDto | null): string | null {
  const item = details?.filter_results?.find((x) => x.filter_name === "nameservers");
  const raw = item?.data?.raw_whois;
  return typeof raw === "string" && raw.trim() ? raw : null;
}

export type WhoisSource =
  | { kind: "raw"; raw: string }
  | { kind: "structured"; filter: DomainDetailsFilterResult };

/**
 * Возвращает самый свежий whois-источник:
 * — `whois_monitoring` (status === "passed") со структурированными полями
 * — `nameservers` с `raw_whois`
 * Бекенд отдаёт filter_results отсортированным desc по created_at,
 * поэтому первый найденный — самый свежий.
 */
export function selectWhoisSource(details: DomainDetailsDataDto | null): WhoisSource | null {
  if (!details?.filter_results) return null;

  for (const f of details.filter_results) {
    if (f.filter_name === "whois_monitoring" && f.status === "passed" && f.data?.whois_status) {
      return { kind: "structured", filter: f };
    }
    if (
      f.filter_name === "nameservers" &&
      typeof f.data?.raw_whois === "string" &&
      f.data.raw_whois.trim()
    ) {
      return { kind: "raw", raw: f.data.raw_whois };
    }
  }

  return null;
}
