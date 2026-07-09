import type { ApiEnvelope } from "@/shared/api";

export type ProxyProtocol = "http" | "https" | "socks5";

/** Known API `status` values; other strings may appear at runtime. */
export type ProxyHealthStatus = "working" | "not_working" | "error" | "pending" | string;

export type ProxyDto = {
  id: number;
  protocol: ProxyProtocol;
  host: string;
  port: number;
  username: string | null;
  password: string | null;
  enabled: boolean;
  /** Checker status; optional for older API responses. */
  status?: ProxyHealthStatus | null;
  last_used_at?: string | null;
  last_error?: string | null;
  created_at: string;
  updated_at: string;
};

export type ProxiesBulkImportDataDto = {
  created: number;
  skipped_duplicates: number;
  invalid: number;
  invalid_items: unknown[];
};

export type ProxiesCheckDataDto = {
  total: number;
  working: number;
  not_working: number;
  errors: number;
};

export type ProxiesDeleteNotWorkingDataDto = {
  deleted: number;
};

export type ProxiesQuery = Partial<{
  protocol: ProxyProtocol;
  enabled: boolean;
  search: string;
  limit: number;
  offset: number;
  sort_by: "created_at" | "host" | "port" | "protocol";
  sort_order: "asc" | "desc";
}>;

export type ProxiesListDataDto = {
  items: ProxyDto[];
  total: number;
  limit: number;
  offset: number;
};

export type ProxiesListResponseDto = ApiEnvelope<ProxiesListDataDto>;
