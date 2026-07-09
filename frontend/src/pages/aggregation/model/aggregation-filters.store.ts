import { create } from "zustand";
import type { DomainsQuery } from "@/entities/domain/model/types";

type AggregationFiltersState = {
  defaultFilters: DomainsQuery;
  filters: DomainsQuery;

  page: number;
  pageSize: number;
  total: number;

  setFilters: (patch: Partial<DomainsQuery>) => void;
  resetFilters: () => void;

  setPage: (page: number) => void;
  setPageSize: (n: number) => void;

  setTotal: (n: number) => void;
  getOffset: () => number;
};

const DEFAULT_FILTERS: DomainsQuery = {
  status: "monitoring",
};

export const useAggregationFiltersStore = create<AggregationFiltersState>((set, get) => ({
  defaultFilters: DEFAULT_FILTERS,
  filters: DEFAULT_FILTERS,

  page: 1,
  pageSize: 15,
  total: 0,

  setFilters: (patch) =>
    set((s) => ({
      filters: { ...s.filters, ...patch },
      page: 1,
    })),

  resetFilters: () => set({ filters: DEFAULT_FILTERS, page: 1 }),

  setPage: (page) => set({ page: Math.max(1, page) }),
  setPageSize: (pageSize) => set({ pageSize, page: 1 }),

  setTotal: (total) => set({ total }),

  getOffset: () => (get().page - 1) * get().pageSize,
}));
