import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type {
  AuctionMatchesPageDataDto,
  AuctionMatchesQuery,
  AuctionMatchesResponseDto,
  AuctionRunStartDataDto,
  AuctionRunsPageDataDto,
  AuctionRunsQuery,
  AuctionRunsResponseDto,
  AuctionRunStartResponseDto,
  AuctionSourceDetailDto,
  AuctionSourceDetailResponseDto,
  AuctionSourcePatchBodyDto,
  AuctionSourcesListDataDto,
  AuctionSourcesListResponseDto,
  DomainAuctionsDataDto,
  DomainAuctionsResponseDto,
} from "./types";

const SKIP_TOAST = { "X-Skip-Error-Toast": "1" };

export async function getAuctionSources(): Promise<AuctionSourcesListDataDto> {
  const { data } = await http.get<AuctionSourcesListResponseDto>("/api/v1/auction-sources");
  return assertSuccess(data);
}

export async function getAuctionSource(source: string): Promise<AuctionSourceDetailDto> {
  const { data } = await http.get<AuctionSourceDetailResponseDto>(
    `/api/v1/auction-sources/${encodeURIComponent(source)}`,
  );
  return assertSuccess(data);
}

export async function patchAuctionSource(
  source: string,
  body: AuctionSourcePatchBodyDto,
): Promise<AuctionSourceDetailDto> {
  const { data } = await http.patch<AuctionSourceDetailResponseDto>(
    `/api/v1/auction-sources/${encodeURIComponent(source)}`,
    body,
  );
  return assertSuccess(data);
}

export async function postAuctionSourceRun(source: string): Promise<AuctionRunStartDataDto> {
  const { data } = await http.post<AuctionRunStartResponseDto>(
    `/api/v1/auction-sources/${encodeURIComponent(source)}/run`,
    {},
    { headers: SKIP_TOAST },
  );
  return assertSuccess(data);
}

export async function getAuctionMatches(
  params?: AuctionMatchesQuery,
): Promise<AuctionMatchesPageDataDto> {
  const { data } = await http.get<AuctionMatchesResponseDto>("/api/v1/auction-matches", {
    params,
  });
  return assertSuccess(data);
}

export async function getDomainAuctions(domainId: number): Promise<DomainAuctionsDataDto> {
  const { data } = await http.get<DomainAuctionsResponseDto>(
    `/api/v1/domains/${domainId}/auctions`,
  );
  return assertSuccess(data);
}

export async function getAuctionRuns(params?: AuctionRunsQuery): Promise<AuctionRunsPageDataDto> {
  const { data } = await http.get<AuctionRunsResponseDto>("/api/v1/auction-runs", { params });
  return assertSuccess(data);
}
