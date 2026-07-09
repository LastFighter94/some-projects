import type { ApiEnvelope } from "@/shared/api";

export type ParserDto = {
  id: number;
  name: string;
  start_url: string;
  enabled: boolean;
  depth: number;
  period_hours: number;
  created_at: string;
  updated_at: string;
};

export type ParsersQuery = Partial<{
  enabled: boolean;
  name: string;
  limit: number;
  offset: number;
}>;

export type ParsersListDataDto = {
  parsers: ParserDto[];
  count: number;
};

export type ParsersListResponseDto = ApiEnvelope<ParsersListDataDto>;

export type CreateParserBody = {
  name: string;
  start_url: string;
  enabled: boolean;
  depth: number;
  period_hours: number;
};

export type UpdateParserBody = Partial<{
  name: string;
  start_url: string;
  enabled: boolean;
  depth: number;
  period_hours: number;
}>;

export type RunParserDataDto = {
  started: boolean;
  parser_id: number;
  message: string;
};

export type ParserLogDto = {
  id: number;
  parser_id: number;
  timestamp: string;
  event: string;
  start_url: string | null;
  page_url: string | null;
  found_links: number | null;
  error: string | null;
  message: string;
  raw_data: Record<string, unknown> | null;
};

export type ParserLogsQuery = Partial<{
  parser_id: number;
  event: string;
  after: string;
  before: string;
  limit: number;
  offset: number;
}>;

export type ParserLogsListDataDto = {
  logs: ParserLogDto[];
  count: number;
};

export type ParserLogsListResponseDto = ApiEnvelope<ParserLogsListDataDto>;
