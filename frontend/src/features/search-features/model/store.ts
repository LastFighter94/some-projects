import { create } from "zustand";
import type { DomainsQuery } from "@/entities/domain/model/types";

type DomainsFiltersState = {
  filters: DomainsQuery;
  defaultFilters: DomainsQuery;

  page: number;
  pageSize: number;
  total: number;
  initialTotal: number | null;

  scrollTop: number;

  setFilters: (patch: Partial<DomainsQuery>) => void;
  resetFilters: () => void;

  setPage: (page: number) => void;
  setPageSize: (n: number) => void;

  setTotal: (n: number) => void;
  setInitialTotalOnce: (total: number) => void;

  setScrollTop: (n: number) => void;

  getOffset: () => number;
};

const EMPTY_DEFAULTS: DomainsQuery = {};

function createDomainsFiltersStore(defaultFilters: DomainsQuery = EMPTY_DEFAULTS) {
  return create<DomainsFiltersState>((set, get) => ({
    defaultFilters,
    filters: defaultFilters,

    page: 1,
    pageSize: 15,
    total: 0,
    initialTotal: null,

    scrollTop: 0,

    setFilters: (patch) =>
      set((s) => ({
        filters: { ...s.filters, ...patch },
        page: 1,
        scrollTop: 0,
      })),

    resetFilters: () => set({ filters: defaultFilters, page: 1, scrollTop: 0 }),

    setPage: (page) => set({ page: Math.max(1, page), scrollTop: 0 }),
    setPageSize: (pageSize) => set({ pageSize, page: 1, scrollTop: 0 }),

    setTotal: (total) => set({ total }),
    setInitialTotalOnce: (total) =>
      set((s) => (s.initialTotal == null ? { initialTotal: total } : s)),

    setScrollTop: (scrollTop) => set({ scrollTop }),

    getOffset: () => (get().page - 1) * get().pageSize,
  }));
}

export const useAllDatabaseFiltersStore = createDomainsFiltersStore({ status: "monitoring" });
export const useParserDatabaseFiltersStore = createDomainsFiltersStore();
export const useAhrefsDatabaseFiltersStore = createDomainsFiltersStore();
