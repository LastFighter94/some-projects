import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api";
import type {
  CreateParserBody,
  ParserDto,
  ParserLogsListDataDto,
  ParserLogsQuery,
  ParsersListDataDto,
  ParsersQuery,
  RunParserDataDto,
  UpdateParserBody,
} from "./types";

export async function listParsers(params: ParsersQuery): Promise<ParsersListDataDto> {
  const { data } = await http.get<ApiEnvelope<ParsersListDataDto>>("/api/v1/parsers", { params });
  const payload = assertSuccess(data);
  return {
    parsers: payload.parsers ?? [],
    count: payload.count ?? 0,
  };
}

export async function getParser(id: number): Promise<ParserDto> {
  const { data } = await http.get<ApiEnvelope<ParserDto>>(`/api/v1/parsers/${id}`);
  return assertSuccess(data);
}

export async function createParser(body: CreateParserBody): Promise<ParserDto> {
  const { data } = await http.post<ApiEnvelope<ParserDto>>("/api/v1/parsers", body);
  return assertSuccess(data);
}

export async function updateParser(id: number, body: UpdateParserBody): Promise<ParserDto> {
  const { data } = await http.put<ApiEnvelope<ParserDto>>(`/api/v1/parsers/${id}`, body);
  return assertSuccess(data);
}

export async function deleteParser(id: number): Promise<void> {
  const { data } = await http.delete<ApiEnvelope<{ status?: string }>>(`/api/v1/parsers/${id}`);
  assertSuccess(data);
}

export async function enableParser(id: number): Promise<ParserDto> {
  const { data } = await http.post<ApiEnvelope<ParserDto>>(`/api/v1/parsers/${id}/enable`);
  return assertSuccess(data);
}

export async function disableParser(id: number): Promise<ParserDto> {
  const { data } = await http.post<ApiEnvelope<ParserDto>>(`/api/v1/parsers/${id}/disable`);
  return assertSuccess(data);
}

export async function runParser(id: number): Promise<RunParserDataDto> {
  const { data } = await http.post<ApiEnvelope<RunParserDataDto>>(`/api/v1/parsers/${id}/run`);
  return assertSuccess(data);
}

export async function getAllParserLogs(params: ParserLogsQuery): Promise<ParserLogsListDataDto> {
  const { data } = await http.get<ApiEnvelope<ParserLogsListDataDto>>("/api/v1/parsers/logs", {
    params,
  });
  const payload = assertSuccess(data);
  return {
    logs: payload.logs ?? [],
    count: payload.count ?? 0,
  };
}
