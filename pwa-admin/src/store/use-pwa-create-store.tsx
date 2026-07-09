import { createStore, useStore } from "zustand";
import { createContext, useContext } from "react";
import type {
  PwaTemplate,
  TrackerWhiteSource,
  BrowserBarColor,
  InstallButtonLoader,
  GeoRuleInput,
  ScreenshotInput,
  PwaAggregate,
  ReviewInput,
  RecommendedInput,
} from "@/api/pwas";
import type { DomainSearchResult } from "@/api/domains";
import { aggregateToStoreSlice } from "./pwa-aggregate-utils";

export type ReviewDraft = ReviewInput;

// ─── Step types ───────────────────────────────────────────────────────────────

export type PwaCreateStep = 1 | 2 | 3 | 4;
export type DomainMode = "select" | "cloudflare" | "buy" | "subdomain";

// Step 1 - Domain
type Step1 = {
  mode: DomainMode;
  // select
  selectedDomainId: number | null;
  // cloudflare
  cfDomainName: string;
  cfAccountId: number | null;
  cfCreatedDomainId: number | null;
  cfNsServers: string[];
  cfNsStatus: "pending_ns" | "active" | "error";
  // buy
  buyQuery: string;
  buyResults: DomainSearchResult[];
  buySelectedName: string | null;
  buyCfAccountId: number | null;
  buyPeriodYears: number;
  buyCreatedDomainId: number | null;
  // subdomain
  subPrefix: string;
  subBaseDomainId: number | null;
  subCreatedDomainId: number | null;
};

// Step 2 - Tracker
export type Step2 = {
  multiGeoEnabled: boolean;
  geoRules: GeoRuleInput[];
  // показывается вместо geoRules, когда мульти-гео выключен; маппится на fallback_url
  trackerUrl: string;
  // «Ссылка для нецелевого трафика» — живые юзеры, чьё гео не совпало; маппится на offtarget_url
  offtargetUrl: string;
  iosRedirectEnabled: boolean;
  iosRedirectUrl: string;
  iosAppUrl: string;
  passGet: boolean;
  fullscreen: boolean;
  cookies: boolean;
  ignoreCloak: boolean;
  trafficBack: boolean;
  utmSource: boolean;
  whiteSource: TrackerWhiteSource;
  whiteRedirectUrl: string;
  whitePageFile: File | null;
  whitePageAssetUrl: string | null;
  uaBlacklistEnabled: boolean;
  uaBlacklistExtra: string[];
};

// Step 3 - Template
type Step3 = {
  template: PwaTemplate;
  mediaTemplateId: number | null;
  browserBarColor: BrowserBarColor;
  buttonLoader: InstallButtonLoader;
};

// Step 4 - Content → AppStore blob
type AppStoreData = {
  categoryPosition: string;
  size: string;
  currentVersion: string;
  whatsNew: {
    enabled: boolean;
    version: string;
    releaseDate: string;
    text: string;
  };
  accessibility: {
    enabled: boolean;
    voiceOver: boolean;
    zoom: boolean;
    dynamicType: boolean;
    subtitlesCaptioning: boolean;
  };
  information: {
    enabled: boolean;
    rows: Array<{ uid: number; key: string; value: string }>;
  };
};

// Step 4 - Content → GooglePlay blob
type GooglePlayData = {
  ratingDistribution: {
    star5: number;
    star4: number;
    star3: number;
    star2: number;
    star1: number;
  };
  dataSafety: {
    enabled: boolean;
  };
};

// Step 4 - Content
type Step4 = {
  appName: string;
  appIconUrl: string;
  appIconFile: File | null;
  publisher: string;
  rating: number;
  ratingCount: number;
  ageRating: string;
  mainDescription: string;
  downloadsCount: string;
  lastUpdatedDate: string;
  category: string;
  screenshots: ScreenshotInput[];
  reviews: ReviewDraft[];
  recommended: RecommendedInput[];
  appstore: AppStoreData;
  googleplay: GooglePlayData;
};

// PWA meta (common across all steps)
type PwaMeta = {
  name: string;
  defaultLocale: string;
  useBrowserLanguage: boolean;
  tags: string[];
  /** Base locale + locales with saved translations (hydrated on edit). */
  translationLocales: string[];
};

// ─── Full state ───────────────────────────────────────────────────────────────

type PwaCreateState = {
  currentStep: PwaCreateStep;
  draftId: number | null;
  meta: PwaMeta;
  step1: Step1;
  step2: Step2;
  step3: Step3;
  step4: Step4;
};

type PwaCreateActions = {
  setStep: (step: PwaCreateStep) => void;
  setDraftId: (id: number | null) => void;
  // meta
  setMeta: (patch: Partial<PwaMeta>) => void;
  // step 1
  setStep1: (patch: Partial<Step1>) => void;
  // step 2
  setStep2: (patch: Partial<Step2>) => void;
  // step 3
  setStep3: (patch: Partial<Step3>) => void;
  // step 4
  setStep4: (patch: Partial<Step4>) => void;
  // resolve domain id from completed step 1
  resolvedDomainId: () => number | null;
  reset: () => void;
  loadFromAggregate: (aggregate: PwaAggregate) => void;
  snapshot: () => PwaCreateState;
  restore: (state: PwaCreateState) => void;
};

// ─── Initial state ────────────────────────────────────────────────────────────

const INITIAL_STATE: PwaCreateState = {
  currentStep: 1,
  draftId: null,
  meta: {
    name: "",
    defaultLocale: "en",
    useBrowserLanguage: false,
    tags: [],
    translationLocales: [],
  },
  step1: {
    mode: "select",
    selectedDomainId: null,
    cfDomainName: "",
    cfAccountId: null,
    cfCreatedDomainId: null,
    cfNsServers: [],
    cfNsStatus: "pending_ns",
    buyQuery: "",
    buyResults: [],
    buySelectedName: null,
    buyCfAccountId: null,
    buyPeriodYears: 1,
    buyCreatedDomainId: null,
    subPrefix: "",
    subBaseDomainId: null,
    subCreatedDomainId: null,
  },
  step2: {
    multiGeoEnabled: false,
    geoRules: [],
    trackerUrl: "",
    offtargetUrl: "",
    iosRedirectEnabled: false,
    iosRedirectUrl: "",
    iosAppUrl: "",
    passGet: false,
    fullscreen: false,
    cookies: false,
    ignoreCloak: false,
    trafficBack: false,
    utmSource: false,
    whiteSource: "none",
    whiteRedirectUrl: "",
    whitePageFile: null,
    whitePageAssetUrl: null,
    uaBlacklistEnabled: false,
    uaBlacklistExtra: [],
  },
  step3: {
    template: "app_store",
    mediaTemplateId: null,
    browserBarColor: "white",
    buttonLoader: "none",
  },
  step4: {
    appName: "",
    appIconUrl: "",
    appIconFile: null,
    publisher: "",
    rating: 4.5,
    ratingCount: 0,
    ageRating: "4+",
    mainDescription: "",
    downloadsCount: "",
    lastUpdatedDate: "",
    category: "",
    screenshots: [],
    reviews: [],
    recommended: [],
    googleplay: {
      ratingDistribution: {
        star5: 0.9,
        star4: 0.23,
        star3: 0.01,
        star2: 0.02,
        star1: 0.03,
      },
      dataSafety: { enabled: true },
    },
    appstore: {
      categoryPosition: "",
      size: "",
      currentVersion: "",
      whatsNew: {
        enabled: true,
        version: "",
        releaseDate: "",
        text: "",
      },
      accessibility: {
        enabled: true,
        voiceOver: true,
        zoom: true,
        dynamicType: true,
        subtitlesCaptioning: true,
      },
      information: {
        enabled: true,
        rows: [
          { uid: 0, key: "Провайдер", value: "" },
          { uid: 1, key: "Размер", value: "" },
          { uid: 2, key: "Язык", value: "" },
        ],
      },
    },
  },
};

// ─── Store factory ────────────────────────────────────────────────────────────

type PwaCreateStoreApi = ReturnType<typeof makePwaCreateStore>;

export function makePwaCreateStore() {
  return createStore<PwaCreateState & PwaCreateActions>()((set, get) => ({
    ...INITIAL_STATE,

    setStep: (currentStep) => set({ currentStep }),
    setDraftId: (draftId) => set({ draftId }),

    setMeta: (patch) => set((s) => ({ meta: { ...s.meta, ...patch } })),

    setStep1: (patch) => set((s) => ({ step1: { ...s.step1, ...patch } })),

    setStep2: (patch) => set((s) => ({ step2: { ...s.step2, ...patch } })),

    setStep3: (patch) => set((s) => ({ step3: { ...s.step3, ...patch } })),

    setStep4: (patch) => set((s) => ({ step4: { ...s.step4, ...patch } })),

    resolvedDomainId: () => {
      const { step1 } = get();
      switch (step1.mode) {
        case "select":
          return step1.selectedDomainId;
        case "cloudflare":
          return step1.cfCreatedDomainId;
        case "buy":
          return step1.buyCreatedDomainId;
        case "subdomain":
          return step1.subCreatedDomainId;
      }
    },

    reset: () => set(INITIAL_STATE),
    loadFromAggregate: (aggregate) => {
      const slice = aggregateToStoreSlice(aggregate, get());
      set(slice);
    },

    snapshot: () => {
      const { currentStep, draftId, meta, step1, step2, step3, step4 } = get();
      return { currentStep, draftId, meta, step1, step2, step3, step4 };
    },

    restore: (state) => set(state),
  }));
}

// ─── Context ─────────────────────────────────────────────────────────────────

export const PwaCreateStoreCtx = createContext<PwaCreateStoreApi | null>(null);

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function usePwaCreateStoreCtx() {
  const store = useContext(PwaCreateStoreCtx);
  if (!store)
    throw new Error("usePwaCreateStore: missing PwaCreateStoreProvider");
  return store;
}

type FullState = PwaCreateState & PwaCreateActions;

const selectAll = (s: FullState): FullState => s;

export function usePwaCreateStore(): FullState;
export function usePwaCreateStore<T>(selector: (s: FullState) => T): T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function usePwaCreateStore(selector: (s: FullState) => any = selectAll) {
  const store = usePwaCreateStoreCtx();
  return useStore(store, selector);
}
