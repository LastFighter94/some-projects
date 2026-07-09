import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  AllDomainsDashboardDto,
  AllDomainsDashboardResponseDto,
  DropcatchDashboardDto,
  DropcatchDashboardResponseDto,
  DashboardOverviewDto,
  DashboardOverviewResponseDto,
  DashboardDomainStatusesDto,
  DashboardDomainStatusesResponseDto,
  DashboardCheckQueuesDto,
  DashboardCheckQueuesResponseDto,
  DashboardServiceStatusDto,
  DashboardServicesStatusResponseDto,
  DashboardErrorsDto,
  DashboardErrorsResponseDto,
  TldStatDto,
  DashboardTldStatsResponseDto,
  DashboardParsersDto,
  DashboardParsersResponseDto,
  MainDashboardPeriod,
} from "./types";

export async function getDropcatchDashboard(): Promise<DropcatchDashboardDto> {
  const { data } = await http.get<DropcatchDashboardResponseDto>("/api/v1/dashboard/dropcatch");
  return assertSuccess(data);
}

export async function getAllDomainsDashboard(): Promise<AllDomainsDashboardDto> {
  const { data } = await http.get<AllDomainsDashboardResponseDto>("/api/v1/dashboard/all-domains");
  return assertSuccess(data);
}

export async function getDashboardOverview(period: MainDashboardPeriod): Promise<DashboardOverviewDto> {
  const { data } = await http.get<DashboardOverviewResponseDto>("/api/v1/dashboard/overview", {
    params: { period },
  });
  return assertSuccess(data);
}

export async function getDashboardDomainStatuses(period: MainDashboardPeriod): Promise<DashboardDomainStatusesDto> {
  const { data } = await http.get<DashboardDomainStatusesResponseDto>("/api/v1/dashboard/domain-statuses", {
    params: { period },
  });
  return assertSuccess(data);
}

export async function getDashboardCheckQueues(): Promise<DashboardCheckQueuesDto> {
  const { data } = await http.get<DashboardCheckQueuesResponseDto>("/api/v1/dashboard/check-queues");
  return assertSuccess(data);
}

export async function getDashboardServicesStatus(): Promise<DashboardServiceStatusDto[]> {
  const { data } = await http.get<DashboardServicesStatusResponseDto>("/api/v1/dashboard/services-status");
  return assertSuccess(data);
}

export async function getDashboardErrors(period: MainDashboardPeriod): Promise<DashboardErrorsDto> {
  const { data } = await http.get<DashboardErrorsResponseDto>("/api/v1/dashboard/errors", {
    params: { period },
  });
  return assertSuccess(data);
}

export async function getDashboardTldStats(period: MainDashboardPeriod): Promise<TldStatDto[]> {
  const { data } = await http.get<DashboardTldStatsResponseDto>("/api/v1/dashboard/tld-stats", {
    params: { period },
  });
  return assertSuccess(data);
}

export async function getDashboardParsers(): Promise<DashboardParsersDto> {
  const { data } = await http.get<DashboardParsersResponseDto>("/api/v1/dashboard/parsers");
  return assertSuccess(data);
}
