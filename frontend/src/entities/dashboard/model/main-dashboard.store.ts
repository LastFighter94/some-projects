import { create } from "zustand";

import type { MainDashboardPeriod } from "./types";

type MainDashboardState = {
  period: MainDashboardPeriod;
  setPeriod: (period: MainDashboardPeriod) => void;
};

export const useMainDashboardStore = create<MainDashboardState>((set) => ({
  period: "all_time",
  setPeriod: (period) => set({ period }),
}));
