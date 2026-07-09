import type { ApiSuccessEnvelope } from "@/shared/api/envelope";

/** Item / row status across matches APIs */

export type AuctionMatchStatus = "active" | "ended" | "sold" | "cancelled" | "outdated" | "unknown";

/** Provider run lifecycle */
export type AuctionRunStatus = "running" | "success" | "partial_success" | "error";

/** Last ingestion status shown on auction source rows */
export type AuctionSourceLastStatus =
  | "success"
  | "partial_success"
  | "error"
  | "disabled"
  | "never_run";

export type AuctionSourcesListResponseDto = ApiSuccessEnvelope<AuctionSourcesListDataDto>;

export type AuctionSourcesListDataDto = {
  items: AuctionSourceListItemDto[];
};

export type AuctionSourceListItemDto = {
  source: string;
  name: string;
  enabled: boolean;
  integration_type: string;
  polling_interval_minutes: number;
  last_run_at: string | null;
  next_run_at: string | null;
  last_status: AuctionSourceLastStatus;
  last_error: string | null;
};

export type AuctionSourceDetailResponseDto = ApiSuccessEnvelope<AuctionSourceDetailDto>;

export type AuctionSourceDetailDto = AuctionSourceListItemDto & {
  config: Record<string, unknown>;
};

export type AuctionSourcePatchBodyDto = {
  enabled?: boolean;
  polling_interval_minutes?: number;
  config?: Record<string, unknown>;
};

export type AuctionRunStartResponseDto = ApiSuccessEnvelope<AuctionRunStartDataDto>;

export type AuctionRunStartDataDto = {
  run_id: number;
  status: string;
};

export type AuctionMatchItemDto = {
  id: number;
  domain_id: number;
  auction_item_id: number;
  source: string;
  domain: string;
  auction_url: string;
  current_price: number | null;
  currency: string | null;
  bids_count: number | null;
  buy_now_price: number | null;
  end_time: string | null;
  status: AuctionMatchStatus;
  first_seen_at: string | null;
  last_seen_at: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

export type AuctionMatchesResponseDto = ApiSuccessEnvelope<AuctionMatchesPageDataDto>;

export type AuctionMatchesPageDataDto = {
  items: AuctionMatchItemDto[];
  total: number;
  limit: number;
  offset: number;
};

export type DomainAuctionsResponseDto = ApiSuccessEnvelope<DomainAuctionsDataDto>;

export type DomainAuctionsDataDto = {
  domain_id: number;
  found_on_auction: boolean;
  items: AuctionMatchItemDto[];
};

export type AuctionRunDto = {
  id: number;
  source: string;
  status: AuctionRunStatus;
  started_at: string;
  finished_at: string | null;
  fetched_count: number | null;
  normalized_count: number | null;
  matched_count: number | null;
  skipped_not_in_database_count: number | null;
  created_items_count: number | null;
  updated_items_count: number | null;
  ended_items_count: number | null;
  error_count: number | null;
  error_message: string | null;
  raw_error: string | null;
};

export type AuctionRunsResponseDto = ApiSuccessEnvelope<AuctionRunsPageDataDto>;

export type AuctionRunsPageDataDto = {
  items: AuctionRunDto[];
  total: number;
  limit: number;
  offset: number;
};

/** GET /auction-matches */
export type AuctionMatchesQuery = {
  source?: string;
  status?: AuctionMatchStatus | string;
  domain?: string;
  currency?: string;
  price_from?: number;
  price_to?: number;
  end_time_from?: string;
  end_time_to?: string;
  limit?: number;
  offset?: number;
};

/** GET /auction-runs */
export type AuctionRunsQuery = {
  source?: string;
  status?: AuctionRunStatus | string;
  date_from?: string;
  date_to?: string;
  limit?: number;
  offset?: number;
};
