export type DomainStatus =
  | "new"
  | "filtering"
  | "monitoring"
  | "redemption_period"
  | "pending_delete"
  | "free"
  | "server_hold"
  | "candidate"
  | "purchased"
  | "blacklist";

export type DomainSource =
  | "ahrefs_batch"
  | "ahrefs_linked"
  | "manual"
  | "crawler"
  | "blacklist_import";

export type DomainsSortBy =
  | "created_at"
  | "updated_at"
  | "domain"
  | "length"
  | "status"
  | "tld"
  | "dr"
  | "ur"
  | "traffic";

export type SortOrder = "asc" | "desc";

export type DomainsQuery = {
  // фильтры (status, source, tld, category — comma-separated для API)
  search?: string;
  status?: string;
  source?: string;
  source_file?: string;
  tld?: string;
  category?: string;
  old_content?: boolean;
  for_sale?: boolean;
  found_on_auction?: boolean;

  min_dr?: number;
  max_dr?: number;
  min_ur?: number;
  max_ur?: number;
  min_traffic?: number;
  max_traffic?: number;

  // name_* фильтры (по имени домена без TLD)
  min_name_length?: number;
  max_name_length?: number;
  name_starts_with?: string;
  name_ends_with?: string;
  name_starts_or_ends_with?: string;
  name_not_starts_with?: string;
  name_not_ends_with?: string;

  // сортировка
  sort_by?: DomainsSortBy;
  sort_order?: SortOrder;

  // пагинация
  limit?: number;
  offset?: number;
};

export type DomainDto = {
  id: number;
  domain: string;
  tld: string;
  status: DomainStatus;
  source: DomainSource;
  source_file?: string;
  old_content?: boolean;
  for_sale?: boolean;
  found_on_auction?: boolean;
  category?: string | null;
  created_at: string;
  updated_at: string;
};

export type WhoisStatus =
  | "registered"
  | "redemption_period"
  | "pending_delete"
  | "server_hold"
  | "free"
  | "not_match"
  | "no_match";

export type DomainMetricsDto = {
  id: number;
  domain_id: number;
  dr: number | string;
  ur: number;
  traffic: number;
  keywords?: number;
  backlinks?: number;
  referring_domains?: number;
  expiry_date?: string | null;
  whois_status?: WhoisStatus | null;
  whois_checked_at?: string | null;
  created_at: string;
  updated_at: string;
};

export type DomainsListItemDto = {
  domain: DomainDto;
  metrics?: DomainMetricsDto;
  /** Список кодов площадок, где сейчас активные аукционы (omitempty на бэке). */
  auction_sources?: string[];
};

import type { ApiEnvelope } from "@/shared/api";
import type { MonitoringScheduleSummaryDto } from "@/entities/monitoring/model/types";
import type { AuctionMatchItemDto } from "@/entities/auction/model/types";

export type { ApiEnvelope, ApiErrorEnvelope, ApiSuccessEnvelope } from "@/shared/api";

export type DomainsListDataDto = {
  domains: DomainsListItemDto[] | null;
  total: number;
  limit: number;
  offset: number;
  has_more: boolean;
};

export type DomainDetailsPipelineStateDto = {
  step: string;
  status: string;
  last_run_at?: string | null;
};

export type DomainDetailsFilterResultDto = {
  filter_name: string;
  status: string;
  details?: string | null;
  checked_at?: string | null;
};

export type DomainDetailsHistoryDto = {
  event_type: string;
  old_value?: string | null;
  new_value?: string | null;
  created_at: string;
};

export type DomainDetailsMetricsDto = DomainMetricsDto & {
  registration_date?: string | null;
  expiry_date?: string | null;
  registrar?: string | null;
};

export type DomainDetailsDataDto = {
  domain: DomainDto;
  metrics: DomainMetricsDto;
  pipeline_state?: DomainPipelineStateDto;
  filter_results: DomainDetailsFilterResult[];
  history?: DomainHistoryItem[];
  monitoring_schedule?: MonitoringScheduleSummaryDto | null;
  drop_date?: string | null;
  days_to_drop?: number | null;
  /** Активные аукционные совпадения. Пустой массив, если нет. */
  active_auctions?: AuctionMatchItemDto[];
};

export type DomainDetailsFilterResult = {
  created_at: string;
  domain_id: number;
  filter_name: string;
  filter_type: "fatal" | "info";
  id: number;
  processing_time_ms: number;
  status: "passed" | "failed" | "error" | "skipped";
  error_message?: string;
  data: ResultFilterData;
};

type DetailedFailReason = {
  reason: string;
  reason_value: string;
};

type ResultFilterData = {
  domain_name?: string;
  fail_reasons?: string[];
  detailed_fail_reasons?: DetailedFailReason[];
  has_digits?: boolean;
  has_hyphen?: boolean;
  is_tld_blacklisted?: boolean;
  name_length?: number;
  tld?: string;
  raw_whois?: string;

  whois_status?: string;
  provider?: string;
  registrar?: string;
  expiry_date?: string;
  checked_at?: string;
  previous_domain_status?: string;
  new_domain_status?: string;
  domain_status_changed?: boolean;

  name_servers?: string[];
  response_ms?: number;
  error_category?: string;
};

export type DomainPipelineStateDto = {
  step: string;
  status: string;
  last_run_at?: string;
};

export type DomainFilterResultDto = {
  filter_name: string;
  status: string;
  details?: string;
  checked_at?: string;
};

export type DomainHistoryDto = {
  event_type: string;
  old_value?: string;
  new_value?: string;
  created_at: string;
};

export type DomainDetailsDto = {
  domain: DomainDto;
  metrics: {
    dr: number;
    ur: number;
    traffic: number;
    registration_date?: string;
    expiry_date?: string;
    registrar?: string;
  };
  pipeline_state?: DomainPipelineStateDto;
  filter_results?: DomainDetailsFilterResult[];
  history?: DomainHistoryDto[];
};

export type DomainsListResponseDto = ApiEnvelope<DomainsListDataDto>;
export type DomainDetailsResponseDto = ApiEnvelope<DomainDetailsDataDto>;

// --- Paginated history endpoint types ---

export type HistoryEventType =
  | "status_change"
  | "metric_change"
  | "flag_change"
  | "whois_change"
  | "import_update"
  | "manual_action"
  | "auction_event";

export type HistorySource =
  | "pipeline"
  | "whois_monitoring"
  | "import"
  | "manual_reset"
  | "manual_edit"
  | "api";

export type HistoryDetails = {
  source?: HistorySource | string;
  reason?: string;
  field?: string;
  user_id?: number;
  extra?: Record<string, unknown>;
  /** auction_event payload */
  auction_source?: string;
  auction_url?: string | null;
  currency?: string | null;
  current_price?: number | null;
  buy_now_price?: number | null;
  bids_count?: number | null;
  end_time?: string | null;
  external_id?: string | null;
};

export type DomainHistoryItem = {
  id: number;
  domain_id: number;
  event_type: HistoryEventType | string;
  old_value: string | null;
  new_value: string | null;
  details: HistoryDetails;
  created_at: string;
};

export type HistoryPage = {
  items: DomainHistoryItem[];
  total: number;
  limit: number;
  offset: number;
  has_more: boolean;
};

export type HistoryQuery = {
  limit?: number;
  offset?: number;
  event_type?: string;
};

// --- Paginated filter-results endpoint types ---

export type FilterStatus = "passed" | "failed" | "error" | "skipped";
export type FilterType = "fatal" | "info";

export type FilterResultItem = {
  id: number;
  domain_id: number;
  filter_name: string;
  filter_type: FilterType;
  status: FilterStatus;
  data: Record<string, unknown> | null;
  error_message: string | null;
  processing_time_ms: number | null;
  created_at: string;
};

export type FilterResultsPage = {
  items: FilterResultItem[];
  total: number;
  limit: number;
  offset: number;
  has_more: boolean;
};

export type FilterResultsQuery = {
  limit?: number;
  offset?: number;
  filter_name?: string;
  status?: FilterStatus;
};

export type HistoryPageResponseDto = ApiEnvelope<HistoryPage>;
export type FilterResultsPageResponseDto = ApiEnvelope<FilterResultsPage>;
