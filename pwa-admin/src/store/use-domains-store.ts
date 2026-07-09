import { create } from "zustand";
import {
  getDomains,
  type Domain,
  type DomainCounts,
  type DomainListParams,
} from "@/api/domains";
import { ApiException } from "@/lib/api/types";

type DomainFilters = Pick<
  DomainListParams,
  "status" | "q" | "free" | "sort" | "order"
>;

type DomainsStore = {
  items: Domain[];
  total: number;
  page: number;
  perPage: number;
  loading: boolean;
  error: ApiException | null;
  filters: DomainFilters;
  counts: DomainCounts | null;
  fetch: () => Promise<void>;
  setPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  setFilters: (filters: Partial<DomainFilters>) => void;
};

let requestId = 0;
let abortController: AbortController | null = null;

export const useDomainsStore = create<DomainsStore>((set, get) => ({
  items: [],
  total: 0,
  page: 1,
  perPage: 10,
  loading: false,
  error: null,
  filters: {},
  counts: null,

  fetch: async () => {
    abortController?.abort();
    abortController = new AbortController();
    const { signal } = abortController;
    const id = ++requestId;
    const { page, perPage, filters } = get();
    set({ loading: true, error: null });
    try {
      const res = await getDomains(
        { page, per_page: perPage, ...filters },
        signal,
      );
      if (id !== requestId) return;
      set({
        items: res.domains,
        total: res.total,
        counts: res.counts ?? null,
        loading: false,
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      if (id !== requestId) return;
      set({
        error:
          err instanceof ApiException
            ? err
            : new ApiException(
                {
                  kind: "internal",
                  message: err instanceof Error ? err.message : String(err),
                },
                0,
              ),
        loading: false,
      });
    }
  },

  setPage: (page) => set({ page }),
  setPerPage: (perPage) => set({ perPage, page: 1 }),
  setFilters: (partial) =>
    set((s) => ({ filters: { ...s.filters, ...partial }, page: 1 })),
}));
