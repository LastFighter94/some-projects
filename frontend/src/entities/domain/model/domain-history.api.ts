import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  HistoryPage,
  HistoryPageResponseDto,
  HistoryQuery,
  FilterResultsPage,
  FilterResultsPageResponseDto,
  FilterResultsQuery,
} from "./types";

export async function getDomainHistory(
  domainId: number,
  params?: HistoryQuery,
): Promise<HistoryPage> {
  const { data } = await http.get<HistoryPageResponseDto>(`/api/v1/domains/${domainId}/history`, {
    params,
  });
  return assertSuccess(data);
}

export async function getDomainFilterResults(
  domainId: number,
  params?: FilterResultsQuery,
): Promise<FilterResultsPage> {
  const { data } = await http.get<FilterResultsPageResponseDto>(
    `/api/v1/domains/${domainId}/filter-results`,
    { params },
  );
  return assertSuccess(data);
}
