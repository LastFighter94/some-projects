import { create } from "zustand";
import type { DomainDetailsDataDto } from "./types";
import { getDomainById } from "./upload.api";
import { getErrorMessage } from "@/shared/lib/get-error-message";

export type DomainDetailsRefreshResult = {
  prev: DomainDetailsDataDto | null;
  next: DomainDetailsDataDto;
};

type DomainDetailsState = {
  selectedId: number | null;
  details: DomainDetailsDataDto | null;
  isLoading: boolean;
  error: string | null;
  lastRefreshError: string | null;

  open: (id: number) => Promise<void>;
  refresh: () => Promise<DomainDetailsRefreshResult | null>;
  close: () => void;
  clear: () => void;
};

export const useDomainDetailsStore = create<DomainDetailsState>((set, get) => ({
  selectedId: null,
  details: null,
  isLoading: false,
  error: null,
  lastRefreshError: null,

  open: async (id) => {
    set({
      selectedId: id,
      isLoading: true,
      error: null,
      details: null,
      lastRefreshError: null,
    });

    try {
      const details = await getDomainById(id);
      set({ details, isLoading: false });
    } catch (e) {
      const msg = getErrorMessage(e);
      set({ isLoading: false, error: msg, details: null });
    }
  },

  refresh: async () => {
    const { selectedId, details: prev } = get();
    if (!selectedId) return null;

    try {
      const next = await getDomainById(selectedId);
      if (get().selectedId !== selectedId) return null;
      set({ details: next, lastRefreshError: null });
      return { prev, next };
    } catch (e) {
      const msg = getErrorMessage(e);
      if (get().selectedId !== selectedId) return null;
      set({ lastRefreshError: msg });
      return null;
    }
  },

  close: () => set({ selectedId: null }),
  clear: () =>
    set({
      selectedId: null,
      details: null,
      isLoading: false,
      error: null,
      lastRefreshError: null,
    }),
}));
