import type { ApiEnvelope } from "@/shared/api";

export type CheckType = "whois" | "ns_http" | "ahrefs" | "webarchive" | "public_list" | "for_sale";

export type ErrorType =
  | "auth_error"
  | "forbidden"
  | "rate_limit"
  | "server_error"
  | "timeout"
  | "request_failed"
  | "invalid_response_format"
  | "json_parser_error"
  | "proxy_connection_failed"
  | "unknown_error";

/** Запись из summary.latest_errors / списка ошибок. */
export type CheckErrorListItemDto = {
  id: number;
  domain_id: number | null;
  domain_name: string;
  check_type: CheckType;
  source: string;
  error_type: ErrorType;
  http_status: number | null;
  error_message: string;
  is_resolved: boolean;
  created_at: string;
};

/** Полная карточка одной ошибки. */
export type CheckErrorDetailDto = CheckErrorListItemDto & {
  error_code: string | null;
  raw_error: string | null;
  request_url: string | null;
  proxy_id: number | null;
  api_key_id: number | null;
  job_id: string | number | null;
  resolved_at: string | null;
};

export type CheckErrorPeriodDto = {
  from: string;
  to: string;
};

export type CheckErrorsSummaryDto = {
  period: CheckErrorPeriodDto;
  total_errors: number;
  by_check_type: Partial<Record<CheckType, number>>;
  by_error_type: Partial<Record<ErrorType, number>>;
  by_source: Record<string, number>;
  latest_errors: CheckErrorListItemDto[];
};

export type CheckErrorsListPaginationDto = {
  page: number;
  limit: number;
  total: number;
};

export type CheckErrorsListDto = {
  items: CheckErrorListItemDto[];
  pagination: CheckErrorsListPaginationDto;
  /** Дублируем total на верхнем уровне для совместимости с ServerTable. */
  total: number;
};

export type CheckErrorsSummaryQuery = {
  from?: string;
  to?: string;
  check_type?: string;
  source?: string;
  error_type?: string;
};

export type CheckErrorsListQuery = {
  page?: number;
  limit?: number;
  offset?: number;
  from?: string;
  to?: string;
  domain?: string;
  domain_id?: number;
  check_type?: string;
  source?: string;
  error_type?: string;
  http_status?: number;
  is_resolved?: boolean;
};

export type CheckErrorsSummaryResponseDto = ApiEnvelope<CheckErrorsSummaryDto>;
export type CheckErrorsListResponseDto = ApiEnvelope<{
  items: CheckErrorListItemDto[];
  pagination: CheckErrorsListPaginationDto;
}>;
export type CheckErrorDetailResponseDto = ApiEnvelope<CheckErrorDetailDto>;
