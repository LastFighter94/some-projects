import { create } from "zustand";

type DomainsStatsState = {
  totalDomains: number | null;
  parsersTotal: number | null;
  parsersActive: number | null;
  domainsLast24h: number | null;
  auctionsCount: number | null;
  auctionsLast24h: number | null;
  periodFrom: string | null;
  periodTo: string | null;

  isLoading: boolean;
  error: string | null;

  setTotalDomains: (v: number | null) => void;
  setParsersTotal: (v: number | null) => void;
  setParsersActive: (v: number | null) => void;
  setDomainsLast24h: (v: number | null) => void;
  setAuctionsCount: (v: number | null) => void;
  setAuctionsLast24h: (v: number | null) => void;
  setPeriod: (from: string | null, to: string | null) => void;
  setStats: (payload: {
    totalDomains: number | null;
    parsersTotal: number | null;
    parsersActive: number | null;
    domainsLast24h: number | null;
    auctionsCount: number | null;
    auctionsLast24h: number | null;
    periodFrom: string | null;
    periodTo: string | null;
  }) => void;
  setLoading: (v: boolean) => void;
  setError: (v: string | null) => void;
};

export const useDomainsStatsStore = create<DomainsStatsState>((set) => ({
  totalDomains: null,
  parsersTotal: null,
  parsersActive: null,
  domainsLast24h: null,
  auctionsCount: null,
  auctionsLast24h: null,
  periodFrom: null,
  periodTo: null,

  isLoading: false,
  error: null,

  setTotalDomains: (v) => set({ totalDomains: v }),
  setParsersTotal: (v) => set({ parsersTotal: v }),
  setParsersActive: (v) => set({ parsersActive: v }),
  setDomainsLast24h: (v) => set({ domainsLast24h: v }),
  setAuctionsCount: (v) => set({ auctionsCount: v }),
  setAuctionsLast24h: (v) => set({ auctionsLast24h: v }),
  setPeriod: (from, to) => set({ periodFrom: from, periodTo: to }),
  setStats: (payload) => set(payload),
  setLoading: (v) => set({ isLoading: v }),
  setError: (v) => set({ error: v }),
}));
