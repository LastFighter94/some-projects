import type { DomainsListItemDto, DomainSource, DomainStatus, WhoisStatus } from "./types";

export type SearchRow = {
  id: number;

  domain: string;
  tld: string;
  status: DomainStatus;
  source: DomainSource;
  for_sale: boolean;
  old_content: boolean;

  created_at: string;
  updated_at: string;

  dr: number | null;
  ur: number | null;
  traffic: number | null;
  keywords: number | null;
  backlinks: number | null;
  referring_domains: number | null;

  expiry_date: string | null;
  whois_status: WhoisStatus | null;

  metrics_created_at: string;
  metrics_updated_at: string;

  /** Direct from list response: true if domain currently has active auctions. */
  found_on_auction: boolean;
  /** Direct from list response: source codes (e.g. ["aftermarket"]). */
  auction_sources: string[];
};

function toNumOrNull(v: unknown): number | null {
  if (typeof v === "number" && Number.isFinite(v)) return v;

  if (typeof v === "string") {
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }

  return null;
}

function toBool(v: unknown): boolean {
  return v === true;
}

export function domainsToSearchRows(items: DomainsListItemDto[]): SearchRow[] {
  return items.map((x) => ({
    id: x.domain.id,

    domain: x.domain.domain,
    tld: x.domain.tld,
    status: x.domain.status,
    source: x.domain.source,
    for_sale: toBool(x.domain.for_sale),
    old_content: toBool(x.domain.old_content),

    created_at: x.domain.created_at,
    updated_at: x.domain.updated_at,

    dr: toNumOrNull(x.metrics?.dr),
    ur: toNumOrNull(x.metrics?.ur),
    traffic: toNumOrNull(x.metrics?.traffic),
    keywords: toNumOrNull(x.metrics?.keywords),
    backlinks: toNumOrNull(x.metrics?.backlinks),
    referring_domains: toNumOrNull(x.metrics?.referring_domains),

    expiry_date: x.metrics?.expiry_date ?? null,
    whois_status: x.metrics?.whois_status ?? null,

    metrics_created_at: x.metrics?.created_at ?? "-",
    metrics_updated_at: x.metrics?.updated_at ?? "-",

    found_on_auction: toBool(x.domain.found_on_auction),
    auction_sources: Array.isArray(x.auction_sources) ? x.auction_sources : [],
  }));
}
