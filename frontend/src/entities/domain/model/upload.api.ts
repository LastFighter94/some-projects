import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  DomainsQuery,
  DomainsListResponseDto,
  DomainsListDataDto,
  DomainDetailsResponseDto,
  DomainDetailsDataDto,
} from "./types";

export async function getDomains(params: DomainsQuery): Promise<DomainsListDataDto> {
  const { data } = await http.get<DomainsListResponseDto>("/api/v1/domains", { params });
  const payload = assertSuccess(data);
  return { ...payload, domains: payload.domains ?? [] };
}

export async function getParserDomains(params: DomainsQuery): Promise<DomainsListDataDto> {
  const { data } = await http.get<DomainsListResponseDto>("/api/v1/domains/parser", { params });
  const payload = assertSuccess(data);
  return { ...payload, domains: payload.domains ?? [] };
}

export async function getAhrefsDomains(params: DomainsQuery): Promise<DomainsListDataDto> {
  const { data } = await http.get<DomainsListResponseDto>("/api/v1/domains/ahrefs", { params });
  const payload = assertSuccess(data);
  return { ...payload, domains: payload.domains ?? [] };
}

export async function getDomainById(id: number): Promise<DomainDetailsDataDto> {
  const { data } = await http.get<DomainDetailsResponseDto>(`/api/v1/domains/${id}`);
  return assertSuccess(data);
}
