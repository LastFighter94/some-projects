import type { ApiEnvelope } from "@/shared/api";

// ─── Main Dashboard ───────────────────────────────────────────────────────────

export type MainDashboardPeriod = "all_time" | "last_24h";

// 1. Overview
export type DashboardOverviewDto = {
  period: MainDashboardPeriod;
  total_domains: number;
  active_domains: number;
  blacklist: number;
  monitoring: number;
  in_check_queue: number;
  free: number;
  backorder: number;
  auction: number;
  for_sale: number;
  pending_delete: number;
  redemption: number;
  not_match: number;
  ns_error: number;
};
export type DashboardOverviewResponseDto = ApiEnvelope<DashboardOverviewDto>;

// 2. Domain statuses
export type DashboardDomainStatusesDto = {
  active: number;
  monitoring: number;
  free: number;
  backorder: number;
  auction: number;
  for_sale: number;
  pending_delete: number;
  redemption: number;
  not_match: number;
  ns_error: number;
  blacklist: number;
  check_error: number;
};
export type DashboardDomainStatusesResponseDto = ApiEnvelope<DashboardDomainStatusesDto>;

// 3. Check queues
export type CheckQueueDto = {
  name: string;
  total: number;
  pending: number;
  in_progress: number;
  completed: number;
  failed: number;
};
export type DashboardCheckQueuesDto = {
  total_in_queue: number;
  pipeline: CheckQueueDto;
  queues: CheckQueueDto[];
};
export type DashboardCheckQueuesResponseDto = ApiEnvelope<DashboardCheckQueuesDto>;

// 4. Services status
export type ServiceStatusTone = "ok" | "warning" | "error";
export type DashboardServiceStatusDto = {
  service: string;
  status: ServiceStatusTone;
  successful_checks: number;
  failed_checks: number;
  error_rate: number;
  last_success_at: string | null;
  last_error_at: string | null;
  last_error_message: string | null;
  queue_size: number;
};
export type DashboardServicesStatusResponseDto = ApiEnvelope<DashboardServiceStatusDto[]>;

// 5. Errors
export type DashboardErrorGroupDto = {
  service: string;
  error_type: string;
  count: number;
  last_error_at: string;
};
export type DashboardErrorsDto = {
  period: MainDashboardPeriod;
  groups: DashboardErrorGroupDto[];
  ns_error: number;
};
export type DashboardErrorsResponseDto = ApiEnvelope<DashboardErrorsDto>;

// 6. TLD stats
export type TldStatDto = {
  tld: string;
  total: number;
  active: number;
  free: number;
  backorder: number;
  auction: number;
  for_sale: number;
  pending_delete: number;
  redemption: number;
  blacklist: number;
  ns_error: number;
};
export type DashboardTldStatsResponseDto = ApiEnvelope<TldStatDto[]>;

// 7. Parsers
export type ParserSummaryDto = {
  total_sources: number;
  active_sources: number;
  disabled_sources: number;
  sources_with_errors: number;
  total_links_found: number;
  total_domains_found: number;
  total_domains_added: number;
  total_domains_skipped: number;
  total_blacklisted: number;
};
export type ParserRowDto = {
  source_url: string;
  enabled: boolean;
  depth: number;
  interval_hours: number;
  last_run_at: string | null;
  last_status: "ok" | "error" | "pending";
  run_count: number;
  links_found: number;
  domains_found: number;
  domains_added: number;
  domains_skipped: number;
  blacklisted: number;
  errors_count: number;
  last_error: string;
};
export type DashboardParsersDto = {
  summary: ParserSummaryDto;
  sources: ParserRowDto[];
};
export type DashboardParsersResponseDto = ApiEnvelope<DashboardParsersDto>;

export type DashboardPeriodDto = {
  from: string;
  to: string;
};

export type DropcatchDashboardStatusFoundDto = {
  redemption_period: number;
  pending_delete: number;
  free: number;
  for_sale: number;
};

export type DropcatchDashboardWhoisByServiceDto = Record<string, number>;

export type DropcatchDashboardChecksPerformedDto = {
  whois: number;
  whois_by_service: DropcatchDashboardWhoisByServiceDto;
  ahrefs: number;
  web_archive: number;
  spam_blacklist: number;
  ns: number;
  http: number;
  for_sale: number;
};

export type DropcatchDashboardDto = {
  period: DashboardPeriodDto;
  status_found: DropcatchDashboardStatusFoundDto;
  checks_performed: DropcatchDashboardChecksPerformedDto;
};

export type DropcatchDashboardResponseDto = ApiEnvelope<DropcatchDashboardDto>;

export type AllDomainsDashboardParsersDto = {
  total: number;
  active: number;
  domains_found_24h: number;
};

export type AllDomainsDashboardAuctionsDto = {
  count: number;
  last_24h: number;
};

export type AllDomainsDashboardDto = {
  period: DashboardPeriodDto;
  total_domains: number;
  parsers: AllDomainsDashboardParsersDto;
  auctions?: AllDomainsDashboardAuctionsDto;
};

export type AllDomainsDashboardResponseDto = ApiEnvelope<AllDomainsDashboardDto>;
