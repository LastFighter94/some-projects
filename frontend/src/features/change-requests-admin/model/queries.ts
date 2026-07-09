import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  getChangeRequests,
  getPendingChangeRequests,
  type ChangeRequestsQuery,
} from "@/entities/change-requests";

export const CHANGE_REQUESTS_QUERY_ROOT = ["change-requests"] as const;

export function changeRequestsListQueryKey(query: ChangeRequestsQuery) {
  return [...CHANGE_REQUESTS_QUERY_ROOT, "list", query] as const;
}

export const PENDING_CHANGE_REQUESTS_QUERY_KEY = [
  ...CHANGE_REQUESTS_QUERY_ROOT,
  "pending",
] as const;

export function usePendingChangeRequestsQuery() {
  return useQuery({
    queryKey: PENDING_CHANGE_REQUESTS_QUERY_KEY,
    queryFn: () => getPendingChangeRequests(),
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
    staleTime: 10_000,
  });
}

export function useChangeRequestsQuery(query: ChangeRequestsQuery) {
  return useQuery({
    queryKey: changeRequestsListQueryKey(query),
    queryFn: () => getChangeRequests(query),
    placeholderData: keepPreviousData,
    staleTime: 10_000,
  });
}
