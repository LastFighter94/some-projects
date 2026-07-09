import type { ApiEnvelope } from "@/shared/api";
import type { AuctionMatchStatus } from "@/entities/auction/model/types";
import type { DomainStatus, WhoisStatus } from "@/entities/domain/model/types";

// -------------------------------
// Legacy endpoint (/api/v1/dropcatch) types (kept for compatibility)
// -------------------------------

export type DropcatchDomainDto = {
  id: number;
  domain: string;
  tld: string;
  status: DomainStatus;
  dr: number | null;
  expiry_date: string | null;
  whois_status: WhoisStatus | null;
  days_to_expiry: number | null;
  drop_date?: string | null;
  days_to_drop?: number | null;
};

export type DropcatchDataDto = {
  pending_delete: DropcatchDomainDto[];
  free: DropcatchDomainDto[];
  generated_at: string;
};

export type DropcatchResponseDto = ApiEnvelope<DropcatchDataDto>;

// -------------------------------
// New endpoints (/api/v1/dropcatch/{status}) types
// -------------------------------

export type DropcatchStatus = "free" | "pending_delete" | "server_hold" | "backorder" | "forsale";

export type HotDomainType = "auction" | "forsale" | "free";

/** Status tabs + dedicated auctions listing (`GET /api/v1/dropcatch/auctions`). */
export type DropcatchListKey = DropcatchStatus | "auctions" | "hot-domains";

export type DropcatchSortBy =
  | "domain"
  | "length"
  | "created_at"
  | "updated_at"
  | "status"
  | "dr"
  | "ur"
  | "traffic"
  | "referring_domains";

export type DropcatchQuery = {
  search?: string;
  tld?: string;

  /** Currently honored by backend only on the "forsale" tab. */
  found_on_auction?: boolean;

  /** Currently honored by backend only on the "hot-domains" tab. */
  type?: HotDomainType;

  min_dr?: number;
  max_dr?: number;
  min_traffic?: number;
  max_traffic?: number;

  min_name_length?: number;
  max_name_length?: number;
  name_starts_with?: string;
  name_ends_with?: string;
  name_starts_or_ends_with?: string;
  name_not_starts_with?: string;
  name_not_ends_with?: string;

  sort_by?: DropcatchSortBy | HotDomainSortBy;
  sort_order?: "asc" | "desc";

  limit?: number;
  offset?: number;
};

/** Auction snapshot embedded in dropcatch auctions listing items. */
export type DropcatchItemAuctionDto = {
  source: string;
  auction_url?: string;
  current_price: number | null;
  currency: string | null;
  bids_count?: number | null;
  buy_now_price?: number | null;
  end_time?: string | null;
  status: AuctionMatchStatus;
};

export type DropcatchItemDto = {
  id: number;
  domain: string;
  tld: string;
  status: DomainStatus;
  dr: number | null;
  ur?: number | null;
  traffic: number | null;
  ref_domains: number | null;
  expiry_date: string | null;
  whois_status: WhoisStatus | null;
  days_to_expiry: number | null;
  drop_date: string | null;
  days_to_drop: number | null;
  for_sale?: boolean;
  /** true, если у домена есть активные аукционы. */
  found_on_auction?: boolean;
  /** Список кодов площадок (omitempty — поля может не быть). */
  auction_sources?: string[];
  /** Present on `GET /api/v1/dropcatch/auctions` items. */
  auctions?: DropcatchItemAuctionDto[];
  created_at: string;
  updated_at: string;
};

export type DropcatchPageDto = {
  status: DropcatchStatus;
  items: DropcatchItemDto[];
  total: number;
  limit: number;
  offset: number;
  has_more: boolean;
};

export type DropcatchStatusResponseDto = ApiEnvelope<DropcatchPageDto>;

export type DropcatchAuctionsPageDto = {
  status?: "auctions";
  items: DropcatchItemDto[];
  total: number;
  limit: number;
  offset: number;
  has_more: boolean;
};

export type DropcatchAuctionsResponseDto = ApiEnvelope<DropcatchAuctionsPageDto>;

// -------------------------------
// Hot Domains endpoint (/api/v1/dropcatch/hot)
// -------------------------------

export type HotDomainSortBy = "end_time" | "price" | "score";

export type HotDomainQuery = {
  type?: HotDomainType;
  search?: string;
  sort_by?: HotDomainSortBy;
  sort_order?: "asc" | "desc";
  limit?: number;
  offset?: number;
};

export type HotDomainItemDto = {
  id: number;
  domain: string;
  tld: string;
  status: string;
  types: HotDomainType[];
  auction_source?: string | null;
  auction_url?: string | null;
  auction_end_time?: string | null;
  price?: number | null;
  currency?: string | null;
  for_sale: boolean;
  for_sale_source?: string | null;
  score?: number | null;
  dr?: number | null;
  traffic?: number | null;
};

export type HotDomainsPageDto = {
  status: "hot";
  items: HotDomainItemDto[];
  total: number;
  limit: number;
  offset: number;
  has_more: boolean;
};

export type HotDomainsResponseDto = ApiEnvelope<HotDomainsPageDto>;
