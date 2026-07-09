import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getApiUsageHourly, type ApiUsageHourlyParams } from "@/entities/api-usage";

export const API_USAGE_QUERY_ROOT = ["api-usage"] as const;

export function apiUsageHourlyQueryKey(params: ApiUsageHourlyParams) {
  return [...API_USAGE_QUERY_ROOT, "hourly", params] as const;
}

export function useApiUsageHourlyQuery(params: ApiUsageHourlyParams) {
  return useQuery({
    queryKey: apiUsageHourlyQueryKey(params),
    queryFn: () => getApiUsageHourly(params),
    // Always refetch on key change — small windows are cheap, and the user expects
    // freshly synced data whenever they pick another range/filter.
    staleTime: 0,
    refetchInterval: 60_000,
    refetchOnWindowFocus: false,
    placeholderData: keepPreviousData,
  });
}
