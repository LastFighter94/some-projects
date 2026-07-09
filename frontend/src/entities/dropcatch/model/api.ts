import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  DropcatchAuctionsPageDto,
  DropcatchAuctionsResponseDto,
  DropcatchQuery,
  DropcatchStatus,
  DropcatchStatusResponseDto,
  DropcatchPageDto,
  HotDomainQuery,
  HotDomainsPageDto,
  HotDomainsResponseDto,
} from "./types";

export async function getDropcatchByStatus(
  status: DropcatchStatus,
  params: DropcatchQuery,
): Promise<DropcatchPageDto> {
  const { data } = await http.get<DropcatchStatusResponseDto>(`/api/v1/dropcatch/${status}`, {
    params,
  });
  return assertSuccess(data);
}

export async function getDropcatchAuctions(
  params: DropcatchQuery,
): Promise<DropcatchAuctionsPageDto> {
  const { data } = await http.get<DropcatchAuctionsResponseDto>("/api/v1/dropcatch/auctions", {
    params,
  });
  return assertSuccess(data);
}

export async function getHotDomains(params: HotDomainQuery): Promise<HotDomainsPageDto> {
  const { data } = await http.get<HotDomainsResponseDto>("/api/v1/dropcatch/hot", { params });
  return assertSuccess(data);
}

function appendParams(target: URLSearchParams, params: Record<string, unknown>) {
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue;
    if (typeof v === "string" && v.trim() === "") continue;
    target.set(k, String(v));
  }
}

export type DropcatchExportFormat = "txt" | "csv";

export const EXPORT_MAX_LIMIT = 10_000;

function buildExportUrl(apiPath: string, qs: URLSearchParams): string {
  const base = (http.defaults.baseURL ?? "").replace(/\/$/, "");
  const q = qs.toString();
  const relative = `${base}${apiPath}${q ? `?${q}` : ""}`;
  if (/^https?:\/\//i.test(relative)) return relative;
  if (typeof window !== "undefined") {
    return new URL(relative, window.location.origin).href;
  }
  return relative;
}

export function buildHotDomainsExportUrl(
  params: HotDomainQuery,
  format: DropcatchExportFormat = "txt",
): string {
  const qs = new URLSearchParams();
  appendParams(qs, params as Record<string, unknown>);
  const path = format === "csv" ? "export.csv" : "export";
  return buildExportUrl(`/api/v1/dropcatch/hot/${path}`, qs);
}

export function buildDropcatchExportUrl(
  status: DropcatchStatus,
  params: DropcatchQuery,
  format: DropcatchExportFormat = "txt",
): string {
  const qs = new URLSearchParams();
  appendParams(qs, params as Record<string, unknown>);
  const path = format === "csv" ? "export.csv" : "export";
  return buildExportUrl(`/api/v1/dropcatch/${status}/${path}`, qs);
}
