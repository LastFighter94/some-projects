import type { ApiEnvelope } from "@/shared/api";

export type MonitoringScheduleSummaryDto = {
  whois_next_check: string | null;
  whois_last_check: string | null;
  ns_next_check: string | null;
  ns_last_check: string | null;
  http_next_check: string | null;
  http_last_check: string | null;
  forsale_next_check: string | null;
  forsale_last_check: string | null;
  one_time_checks_done: boolean;
  notification_sent: boolean;
};

export type MonitoringScheduleDto = MonitoringScheduleSummaryDto & {
  id: number;
  domain_id: number;
  created_at: string;
  updated_at: string;
};

export type MonitoringScheduleResponseDto = ApiEnvelope<MonitoringScheduleDto>;

export type MonitoringCheckBodyDto = {
  domain_ids: number[];
  whois?: boolean;
  ns?: boolean;
  http?: boolean;
  forsale?: boolean;
};

export type MonitoringCheckResultDto = {
  accepted: number;
  skipped: number;
  skipped_ids?: number[];
};

export type MonitoringCheckResponseDto = ApiEnvelope<MonitoringCheckResultDto>;

export type MonitoringOneTimeFilterDto = {
  filter: string;
  pending: number;
  deferred: number;
  done: number;
};

export type MonitoringOneTimeStatsDto = {
  pool_total: number;
  filters: MonitoringOneTimeFilterDto[];
};

export type MonitoringQueueStatsDto = {
  whois: number;
  ns: number;
  http: number;
  forsale: number;
  one_time?: MonitoringOneTimeStatsDto;
};

export type MonitoringQueueStatsResponseDto = ApiEnvelope<MonitoringQueueStatsDto>;
