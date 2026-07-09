import { create } from "zustand";
import { ApiException } from "@/lib/api/types";

export type FetchFn<TItem, TFilters> = (
  params: { page: number; per_page: number; signal: AbortSignal } & TFilters,
) => Promise<{ items: TItem[]; total: number }>;

export type ListStoreState<TItem, TFilters> = {
  items: TItem[];
  total: number;
  page: number;
  perPage: number;
  loading: boolean;
  error: ApiException | null;
  filters: TFilters;
};

export type ListStoreActions<TFilters> = {
  fetch: () => Promise<void>;
  setPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  setFilters: (filters: Partial<TFilters>) => void;
  reset: () => void;
};

export type ListStore<TItem, TFilters> = ListStoreState<TItem, TFilters> &
  ListStoreActions<TFilters>;

type Config<TItem, TFilters> = {
  fetchFn: FetchFn<TItem, TFilters>;
  initialFilters: TFilters;
  perPage?: number;
};

export function createListStore<
  TItem,
  TFilters extends Record<string, unknown>,
>({ fetchFn, initialFilters, perPage = 10 }: Config<TItem, TFilters>) {
  const INITIAL: ListStoreState<TItem, TFilters> = {
    items: [],
    total: 0,
    page: 1,
    perPage,
    loading: false,
    error: null,
    filters: initialFilters,
  };

  // Per-store counter so race-condition protection doesn't bleed across stores.
  let requestId = 0;
  let abortController: AbortController | null = null;

  return create<ListStore<TItem, TFilters>>()((set, get) => ({
    ...INITIAL,

    fetch: async () => {
      abortController?.abort();
      abortController = new AbortController();
      const { signal } = abortController;

      const id = ++requestId;
      const { page, perPage: per_page, filters } = get();
      set({ loading: true, error: null });

      try {
        // signal is always last so filters cannot shadow AbortController.signal
        const data = await fetchFn({ page, per_page, ...filters, signal });
        if (id !== requestId) return;
        set({ items: data.items, total: data.total, loading: false });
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

    reset: () => set(INITIAL),
  }));
}
