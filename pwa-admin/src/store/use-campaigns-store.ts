import { create } from "zustand";
import {
  getCampaigns,
  type Campaign,
  type CampaignCounts,
  type CampaignListParams,
  type CampaignStatus,
  type CampaignType,
} from "@/api/campaigns";
import { ApiException } from "@/lib/api/types";

type CampaignFilters = {
  type: CampaignType;
  status: CampaignStatus | "all";
  q: string;
  tag: string;
  country: string;
  date_from: number | null;
  date_to: number | null;
  sort?: CampaignListParams["sort"];
  order?: "asc" | "desc";
};

type FetchOptions = {
  page?: number;
  perPage?: number;
};

type CampaignsStore = {
  items: Campaign[];
  total: number;
  page: number;
  perPage: number;
  loading: boolean;
  error: ApiException | null;
  filters: CampaignFilters;
  counts: CampaignCounts | null;
  fetch: (options?: FetchOptions) => Promise<void>;
  setPage: (page: number) => void;
  setPerPage: (perPage: number) => void;
  setFilters: (filters: Partial<CampaignFilters>) => void;
};

export const useCampaignsStore = create<CampaignsStore>((set, get) => {
  let requestId = 0;
  let abortController: AbortController | null = null;

  return {
    items: [],
    total: 0,
    page: 1,
    perPage: 10,
    loading: false,
    error: null,
    counts: null,
    filters: {
      type: "oneshot",
      status: "all",
      q: "",
      tag: "",
      country: "",
      date_from: null,
      date_to: null,
    },

    fetch: async (options) => {
      if (options?.page !== undefined) {
        set({ page: options.page });
      }
      if (options?.perPage !== undefined) {
        set({ perPage: options.perPage, page: 1 });
      }

      abortController?.abort();
      abortController = new AbortController();
      const { signal } = abortController;
      const id = ++requestId;
      const { page, perPage, filters } = get();
      set({ loading: true, error: null });

      try {
        const res = await getCampaigns(
          {
            page,
            per_page: perPage,
            type: filters.type,
            status: filters.status === "all" ? undefined : filters.status,
            q: filters.q || undefined,
            tag: filters.tag || undefined,
            country: filters.country || undefined,
            date_from: filters.date_from ?? undefined,
            date_to: filters.date_to ?? undefined,
            sort: filters.sort,
            order: filters.order,
          },
          signal,
        );
        if (id !== requestId) return;
        set({
          items: res.campaigns,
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
  };
});
