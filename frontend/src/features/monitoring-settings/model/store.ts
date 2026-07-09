import { create } from "zustand";
import type { MonitoringSettings } from "./types";

const DEFAULTS: MonitoringSettings = {
  base_check_days: 0,
  expiry_soon_days: 0,
  expiry_near_check_days: 0,
  expiry_day_check_hours: 0,
  for_sale_spam_check_days: 0,
};

type MonitoringSettingsState = {
  isOpen: boolean;
  draft: MonitoringSettings;

  open: () => void;
  close: () => void;

  setField: <K extends keyof MonitoringSettings>(key: K, value: MonitoringSettings[K]) => void;
  reset: () => void;

  save: () => Promise<void>; // пока заглушка
};

export const useMonitoringSettingsStore = create<MonitoringSettingsState>((set /* , get */) => ({
  isOpen: false,
  draft: DEFAULTS,

  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),

  setField: (key, value) => set((s) => ({ draft: { ...s.draft, [key]: value } })),

  reset: () => set({ draft: DEFAULTS }),

  save: async () => {
    // TODO: подключим API позже
    set({ isOpen: false });
  },
}));
