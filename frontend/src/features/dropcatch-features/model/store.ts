import { create } from "zustand";
import type { DropcatchListKey, DropcatchQuery } from "@/entities/dropcatch/model/types";

export type DropcatchFiltersState = {
  filters: DropcatchQuery;

  page: number;
  pageSize: number;
  total: number;
  initialTotal: number | null;

  scrollTop: number;

  setFilters: (patch: Partial<DropcatchQuery>) => void;
  resetFilters: () => void;

  setPage: (page: number) => void;
  setPageSize: (n: number) => void;

  setTotal: (n: number) => void;
  setInitialTotalOnce: (total: number) => void;

  setScrollTop: (n: number) => void;

  getOffset: () => number;
};

const DEFAULT_FILTERS: DropcatchQuery = {};
const DEFAULT_HOT_FILTERS: DropcatchQuery = { sort_by: "end_time", sort_order: "asc" };

function createDropcatchFiltersStore(defaultFilters: DropcatchQuery = DEFAULT_FILTERS) {
  return create<DropcatchFiltersState>((set, get) => ({
    filters: defaultFilters,

    page: 1,
    pageSize: 50,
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

export const useDropcatchFreeStore = createDropcatchFiltersStore();
export const useDropcatchHotDomainsStore = createDropcatchFiltersStore(DEFAULT_HOT_FILTERS);
export const useDropcatchBackorderStore = createDropcatchFiltersStore();
export const useDropcatchForSaleStore = createDropcatchFiltersStore();
export const useDropcatchAuctionsStore = createDropcatchFiltersStore();

export function useDropcatchStoreByKey(listKey: DropcatchListKey): DropcatchFiltersState {
  const free = useDropcatchFreeStore();
  const hot = useDropcatchHotDomainsStore();
  const backorder = useDropcatchBackorderStore();
  const forsale = useDropcatchForSaleStore();
  const auctions = useDropcatchAuctionsStore();

  if (listKey === "hot-domains") return hot;
  if (listKey === "backorder") return backorder;
  if (listKey === "forsale") return forsale;
  if (listKey === "auctions") return auctions;
  return free;
}
