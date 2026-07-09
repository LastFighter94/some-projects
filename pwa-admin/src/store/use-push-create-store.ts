import { create } from "zustand";
import type { PushType } from "@/lib/push-data";

export type ValidationErrors = {
  name?: string;
  notificationTitle?: string;
  notificationText?: string;
  pwaIds?: string;
  intervalSeconds?: string;
  scheduledDate?: string;
  scheduledTime?: string;
};

type PushCreateState = {
  type: PushType;
  name: string;
  pwaIds: number[];
  tags: string[]; // фильтр по тегу подписчика → backend: tags
  pwaTags: string[]; // PWA с этими тегами → backend: pwa_tags
  domainIds: number[];
  countries: string[];
  scheduledDate: string;
  scheduledTime: string;
  timezone: string;
  intervalSeconds: number | null;
  notificationTitle: string;
  notificationText: string;
  clickUrl: string;
  usePwaIcon: boolean;
  iconUrl: string;
  iconFile: File | null;
  iconPreviewUrl: string | null;
  bannerFile: File | null;
  bannerPreviewUrl: string | null;
  behaviorImpressions: string;
  behaviorClicks: string;
  behaviorCloses: string;
  behaviorRegistration: string;
  behaviorDeposit: string;
  hasSubmitted: boolean;
  requireRunAt: boolean;
};

type PushCreateActions = {
  setType: (type: PushType) => void;
  setName: (v: string) => void;
  setPwaIds: (ids: number[]) => void;
  setTags: (tags: string[]) => void;
  setPwaTags: (tags: string[]) => void;
  setDomainIds: (ids: number[]) => void;
  setCountries: (v: string[]) => void;
  setScheduledDate: (v: string) => void;
  setScheduledTime: (v: string) => void;
  setTimezone: (v: string) => void;
  setIntervalSeconds: (v: number | null) => void;
  setNotificationTitle: (v: string) => void;
  setNotificationText: (v: string) => void;
  setClickUrl: (v: string) => void;
  setUsePwaIcon: (v: boolean) => void;
  setIconUrl: (v: string) => void;
  setIconFile: (f: File | null) => void;
  setBannerFile: (f: File | null) => void;
  setBehaviorImpressions: (v: string) => void;
  setBehaviorClicks: (v: string) => void;
  setBehaviorCloses: (v: string) => void;
  setBehaviorRegistration: (v: string) => void;
  setBehaviorDeposit: (v: string) => void;
  getErrors: () => ValidationErrors;
  validate: (requireRunAt?: boolean) => boolean;
  reset: () => void;
};

const INITIAL_STATE: PushCreateState = {
  type: "one-time",
  name: "",
  pwaIds: [],
  tags: [],
  pwaTags: [],
  domainIds: [],
  countries: [],
  scheduledDate: "",
  scheduledTime: "",
  timezone: "UTC",
  intervalSeconds: null,
  notificationTitle: "",
  notificationText: "",
  clickUrl: "",
  usePwaIcon: false,
  iconUrl: "",
  iconFile: null,
  iconPreviewUrl: null,
  bannerFile: null,
  bannerPreviewUrl: null,
  behaviorImpressions: "Не используется",
  behaviorClicks: "Не используется",
  behaviorCloses: "Не используется",
  behaviorRegistration: "Не используется",
  behaviorDeposit: "Не используется",
  hasSubmitted: false,
  requireRunAt: false,
};

export const usePushCreateStore = create<PushCreateState & PushCreateActions>()(
  (set, get) => ({
    ...INITIAL_STATE,

    setType: (type) => set({ type }),
    setName: (name) => set({ name }),
    setPwaIds: (pwaIds) => set({ pwaIds }),
    setTags: (tags) => set({ tags }),
    setPwaTags: (pwaTags) => set({ pwaTags }),
    setDomainIds: (domainIds) => set({ domainIds }),
    setCountries: (countries) => set({ countries }),
    setScheduledDate: (scheduledDate) => set({ scheduledDate }),
    setScheduledTime: (scheduledTime) => set({ scheduledTime }),
    setTimezone: (timezone) => set({ timezone }),
    setIntervalSeconds: (intervalSeconds) => set({ intervalSeconds }),
    setNotificationTitle: (notificationTitle) => set({ notificationTitle }),
    setNotificationText: (notificationText) => set({ notificationText }),
    setClickUrl: (clickUrl) => set({ clickUrl }),
    setUsePwaIcon: (usePwaIcon) => set({ usePwaIcon }),
    setIconUrl: (iconUrl) => set({ iconUrl }),
    setIconFile: (iconFile) =>
      set((state) => {
        if (state.iconPreviewUrl) URL.revokeObjectURL(state.iconPreviewUrl);
        return {
          iconFile,
          iconPreviewUrl: iconFile ? URL.createObjectURL(iconFile) : null,
        };
      }),
    setBannerFile: (bannerFile) =>
      set((state) => {
        if (state.bannerPreviewUrl) URL.revokeObjectURL(state.bannerPreviewUrl);
        return {
          bannerFile,
          bannerPreviewUrl: bannerFile ? URL.createObjectURL(bannerFile) : null,
        };
      }),
    setBehaviorImpressions: (behaviorImpressions) =>
      set({ behaviorImpressions }),
    setBehaviorClicks: (behaviorClicks) => set({ behaviorClicks }),
    setBehaviorCloses: (behaviorCloses) => set({ behaviorCloses }),
    setBehaviorRegistration: (behaviorRegistration) =>
      set({ behaviorRegistration }),
    setBehaviorDeposit: (behaviorDeposit) => set({ behaviorDeposit }),

    getErrors: () => {
      const s = get();
      const errors: ValidationErrors = {};
      if (!s.name.trim()) errors.name = "Обязательное поле";
      if (!s.notificationTitle.trim())
        errors.notificationTitle = "Обязательное поле";
      if (!s.notificationText.trim())
        errors.notificationText = "Обязательное поле";
      if (s.type === "interval" && s.pwaIds.length === 0)
        errors.pwaIds = "Выберите хотя бы одно PWA";
      if (s.type === "interval" && !s.intervalSeconds)
        errors.intervalSeconds = "Укажите интервал";
      if (s.requireRunAt && !s.scheduledDate)
        errors.scheduledDate = "Укажите дату отправки";
      if (s.requireRunAt && !s.scheduledTime)
        errors.scheduledTime = "Укажите время отправки";
      return errors;
    },

    validate: (requireRunAt = false) => {
      set({ hasSubmitted: true, requireRunAt });
      const errors = get().getErrors();
      return Object.keys(errors).length === 0;
    },

    reset: () => {
      const state = get();
      if (state.iconPreviewUrl) URL.revokeObjectURL(state.iconPreviewUrl);
      if (state.bannerPreviewUrl) URL.revokeObjectURL(state.bannerPreviewUrl);
      set(INITIAL_STATE);
    },
  }),
);
