import { useQuery } from "@tanstack/react-query";
import { getFilterLimits } from "@/entities/filter-limits";

export const FILTER_LIMITS_QUERY_KEY = ["filter-limits"] as const;

export function useFilterLimitsQuery() {
  return useQuery({
    queryKey: FILTER_LIMITS_QUERY_KEY,
    queryFn: () => getFilterLimits(),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}
