import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  ProxiesBulkImportDataDto,
  ProxiesCheckDataDto,
  ProxiesDeleteNotWorkingDataDto,
  ProxiesListDataDto,
  ProxiesListResponseDto,
  ProxiesQuery,
  ProxyDto,
  ProxyProtocol,
} from "./types";

export async function getProxies(params: ProxiesQuery): Promise<ProxiesListDataDto> {
  const { data } = await http.get<ProxiesListResponseDto>("/api/v1/proxies", { params });
  const payload = assertSuccess(data);
  return {
    ...payload,
    items: payload.items ?? [],
  };
}

export type CreateProxyBody = {
  protocol: ProxyProtocol;
  host: string;
  port: number;
  username?: string;
  password?: string;
};

export async function createProxy(body: CreateProxyBody): Promise<ProxyDto> {
  const { data } = await http.post<{ success: true; data: ProxyDto }>("/api/v1/proxies", body);
  return assertSuccess(data);
}

export type UpdateProxyBody = Partial<{
  protocol: ProxyProtocol;
  host: string;
  port: number;
  username: string | null;
  password: string | null;
  enabled: boolean;
}>;

export async function updateProxy(id: number, body: UpdateProxyBody): Promise<ProxyDto> {
  const { data } = await http.patch<{ success: true; data: ProxyDto }>(
    `/api/v1/proxies/${id}`,
    body,
  );
  return assertSuccess(data);
}

export async function deleteProxy(id: number): Promise<{ status: string }> {
  const { data } = await http.delete<{ success: true; data: { status: string } }>(
    `/api/v1/proxies/${id}`,
  );
  return assertSuccess(data);
}

export async function bulkImportProxies(body: {
  proxies: string[];
}): Promise<ProxiesBulkImportDataDto> {
  const { data } = await http.post<{ success: true; data: ProxiesBulkImportDataDto }>(
    "/api/v1/proxies/bulk-import",
    body,
  );
  return assertSuccess(data);
}

export async function checkProxies(): Promise<ProxiesCheckDataDto> {
  const { data } = await http.post<{ success: true; data: ProxiesCheckDataDto }>(
    "/api/v1/proxies/check",
    {},
  );
  return assertSuccess(data);
}

export async function deleteNotWorkingProxies(): Promise<ProxiesDeleteNotWorkingDataDto> {
  const { data } = await http.delete<{ success: true; data: ProxiesDeleteNotWorkingDataDto }>(
    "/api/v1/proxies/not-working",
  );
  return assertSuccess(data);
}
