import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  type UseQueryOptions,
} from "@tanstack/react-query";
import {
  getAuctionMatches,
  getAuctionRuns,
  getAuctionSource,
  getAuctionSources,
  getDomainAuctions,
  patchAuctionSource,
  postAuctionSourceRun,
} from "@/entities/auction/model/auction.api";
import type {
  AuctionMatchesPageDataDto,
  AuctionMatchesQuery,
  AuctionRunsPageDataDto,
  AuctionRunsQuery,
  AuctionSourcePatchBodyDto,
} from "@/entities/auction/model/types";

export const auctionKeys = {
  sources: () => ["auction-sources"] as const,
  sourceDetail: (s: string) => ["auction-source", s] as const,
  runs: (q: AuctionRunsQuery) => ["auction-runs", q] as const,
  matches: (q: AuctionMatchesQuery) => ["auction-matches", q] as const,
  domainAuctions: (domainId: number) => ["domain-auctions", domainId] as const,
};

/** Polling defaults for ingestion status on sources screens (spec: ~30s). */
const POLL_MS = 30_000;

export function useAuctionSourcesQuery(options?: { enabled?: boolean; poll?: boolean }) {
  return useQuery({
    queryKey: auctionKeys.sources(),
    queryFn: getAuctionSources,
    staleTime: 15_000,
    enabled: options?.enabled ?? true,
    refetchInterval: options?.poll ? POLL_MS : false,
  });
}

export function useAuctionSourceQuery(source: string | undefined, options?: { poll?: boolean }) {
  return useQuery({
    queryKey: auctionKeys.sourceDetail(source ?? ""),
    queryFn: () => getAuctionSource(source!),
    enabled: Boolean(source),
    staleTime: 15_000,
    refetchInterval: options?.poll ? POLL_MS : false,
  });
}

export function useDomainAuctionsQuery(domainId: number | null | undefined) {
  return useQuery({
    queryKey: auctionKeys.domainAuctions(domainId ?? 0),
    queryFn: () => getDomainAuctions(domainId!),
    enabled: domainId != null && Number.isFinite(domainId) && domainId > 0,
  });
}

export function useAuctionRunsQuery(
  params: AuctionRunsQuery,
  options?: Omit<
    UseQueryOptions<AuctionRunsPageDataDto, Error, AuctionRunsPageDataDto, readonly unknown[]>,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery({
    queryKey: auctionKeys.runs(params),
    queryFn: () => getAuctionRuns(params),
    staleTime: 20_000,
    placeholderData: keepPreviousData,
    ...options,
  });
}

export function useAuctionMatchesQuery(
  params: AuctionMatchesQuery,
  options?: Omit<
    UseQueryOptions<
      AuctionMatchesPageDataDto,
      Error,
      AuctionMatchesPageDataDto,
      readonly unknown[]
    >,
    "queryKey" | "queryFn"
  >,
) {
  return useQuery({
    queryKey: auctionKeys.matches(params),
    queryFn: () => getAuctionMatches(params),
    staleTime: 20_000,
    placeholderData: keepPreviousData,
    ...options,
  });
}

export function usePatchAuctionSourceMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ source, body }: { source: string; body: AuctionSourcePatchBodyDto }) =>
      patchAuctionSource(source, body),
    onSuccess: (_, { source }) => {
      void qc.invalidateQueries({ queryKey: auctionKeys.sources() });
      void qc.invalidateQueries({ queryKey: auctionKeys.sourceDetail(source) });
      void qc.invalidateQueries({ predicate: ({ queryKey }) => queryKey[0] === "auction-runs" });
    },
  });
}

export function useRunAuctionSourceMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (source: string) => postAuctionSourceRun(source),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: auctionKeys.sources() });
      void qc.invalidateQueries({ predicate: ({ queryKey }) => queryKey[0] === "auction-runs" });
    },
  });
}
