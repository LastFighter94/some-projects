import {
  createPwaItemModel,
  type PwaItemModel,
} from "./pwas/models/pwa-item.model.ts";
import { apiRequest } from "@/lib/api/client";
import { API, MOCK_MODE } from "@/lib/api/config";
import { abortableDelay } from "@/lib/abortable-delay";
import { getPwaById, type PwaRow } from "@/lib/pwa-data";
import { ApiException, type ListEnvelope } from "@/lib/api/types";

// ─── Enums ────────────────────────────────────────────────────────────────────

export type PwaTemplate = "app_store" | "google_play";
export type PwaStatus = "draft" | "active" | "disabled";
export type TrackerWhiteSource = "none" | "redirect301" | "custom";
export type BrowserBarColor = "black" | "white";
export type InstallButtonLoader = "none" | "spinner" | "progress_bar" | "dots";

// ─── Sub-models ───────────────────────────────────────────────────────────────

export type PwaScreenshot = {
  id: number;
  pwa_id: number;
  url: string;
  platform: string;
  sort_order: number;
};

export type PwaReview = {
  id: number;
  pwa_id: number;
  author_name: string;
  avatar_url: string;
  review_date: string;
  rating: number;
  title: string;
  text: string;
  helpful_count: number;
  likes_count: number;
  reply_author: string;
  reply_date: string;
  reply_text: string;
  sort_order: number;
};

export type PwaRecommended = {
  id: number;
  pwa_id: number;
  icon_url: string;
  name: string;
  link: string;
  category: string;
  sort_order: number;
};

export type PwaGeoRule = {
  id: number;
  pwa_id: number;
  geo: string;
  target_url: string;
  sort_order: number;
};

export type PwaTag = {
  id: number;
  team_id: number;
  name: string;
};

export type PwaTranslation = {
  id: number;
  pwa_id: number;
  locale: string;
  field_path: string;
  value: string;
};

export type PwaContent = {
  pwa_id: number;
  app_icon_url: string;
  app_name: string;
  publisher: string;
  rating: number;
  rating_count: number;
  age_rating: string;
  main_description: string;
  downloads_count: string;
  last_updated_date: string;
  category: string;
  appstore: Record<string, unknown> | null;
  googleplay: Record<string, unknown> | null;
  browser_bar_color: BrowserBarColor | null;
  install_button_loader: InstallButtonLoader | null;
};

export type PwaTracker = {
  pwa_id: number;
  multi_geo_enabled: boolean;
  use_browser_language: boolean;
  fallback_url: string;
  offtarget_url: string | null;
  ios_redirect_enabled: boolean;
  ios_redirect_url: string | null;
  ios_app_url: string | null;
  pass_get: boolean;
  fullscreen: boolean;
  cookies: boolean;
  ignore_cloak: boolean;
  traffic_back: boolean;
  utm_source: boolean;
  ua_blacklist_enabled: boolean;
  white_source: TrackerWhiteSource;
  white_redirect_url: string | null;
  white_page_asset_url: string | null;
  ua_blacklist_extra: string[];
};

// ─── Core model ───────────────────────────────────────────────────────────────

export type Pwa = {
  id: number;
  team_id: number;
  name: string;
  domain_id: number | null;
  domain_name: string | null;
  template: PwaTemplate;
  status: PwaStatus;
  default_locale: string;
  use_browser_language: boolean;
  vapid_public: string;
  created_at: string;
  updated_at: string;
  tags: string[];
};

export type PwaAggregate = {
  pwa: Pwa;
  content: PwaContent | null;
  screenshots: PwaScreenshot[];
  reviews: PwaReview[];
  recommended: PwaRecommended[];
  tracker: PwaTracker | null;
  geo_rules: PwaGeoRule[];
  tags: PwaTag[];
  translations: PwaTranslation[];
};

// ─── Input types ──────────────────────────────────────────────────────────────

export type ScreenshotInput = {
  url: string;
  platform: string;
  sort_order: number;
};

export type ReviewInput = {
  author_name: string;
  avatar_url: string;
  review_date: string;
  rating: number;
  title: string;
  text: string;
  helpful_count: number;
  likes_count: number;
  reply_author: string;
  reply_date: string;
  reply_text: string;
  sort_order: number;
};

export type RecommendedInput = {
  icon_url: string;
  name: string;
  link: string;
  category: string;
  /** When absent, preview falls back to PREVIEW_DEFAULT_RECOMMENDED_RATING */
  rating?: number;
  sort_order: number;
};

export type GeoRuleInput = {
  geo: string;
  target_url: string;
  sort_order: number;
};

export type ContentInput = Omit<PwaContent, "pwa_id">;
export type TrackerInput = Omit<PwaTracker, "pwa_id">;

export type CreatePwaInput = {
  name: string;
  template: PwaTemplate;
  domain_id?: number;
  default_locale?: string;
  use_browser_language?: boolean;
  content?: ContentInput;
  screenshots?: ScreenshotInput[];
  reviews?: ReviewInput[];
  recommended?: RecommendedInput[];
  tracker?: TrackerInput;
  geo_rules?: GeoRuleInput[];
  tags?: string[];
};

export type UpdatePwaInput = Partial<
  Pick<
    CreatePwaInput,
    "name" | "template" | "default_locale" | "use_browser_language"
  > & {
    domain_id: number | null;
    content: ContentInput | null;
    screenshots: ScreenshotInput[] | null;
    reviews: ReviewInput[] | null;
    recommended: RecommendedInput[] | null;
    tracker: TrackerInput | null;
    geo_rules: GeoRuleInput[] | null;
    tags: string[] | null;
  }
>;

export type PwaListParams = {
  status?: PwaStatus;
  tag?: string;
  q?: string;
  sort?: "name" | "created_at" | "status";
  order?: "asc" | "desc";
  page?: number;
  per_page?: number;
  deleted?: boolean;
};

export type PwaListResponse = ListEnvelope<"pwas", Pwa>;

export type PwaValidateResponse =
  | { ready: true }
  | { ready: false; reason: string };

// ─── API functions ────────────────────────────────────────────────────────────

export async function getPwas(
  params?: PwaListParams,
  signal?: AbortSignal,
): Promise<PwaListResponse> {
  if (MOCK_MODE) {
    console.log("mock");
    await abortableDelay(120, signal);
    return { pwas: [], total: 0, page: 1, per_page: 20 };
  }
  console.log("prod");
  return apiRequest<PwaListResponse>(API.pwas, {
    params: params as Record<
      string,
      string | number | boolean | null | undefined
    >,
    signal,
  });
}

/** Получить модели PWA */
export async function getPwasModels(
  params?: PwaListParams,
  signal?: AbortSignal,
): Promise<PwaItemModel[]> {
  const data = await getPwas(params, signal);

  return data.pwas.map((item) => createPwaItemModel(item));
}

function mockRowToPwa(row: PwaRow): Pwa {
  return {
    id: row.id,
    team_id: 1,
    name: row.name,
    domain_id: null,
    domain_name: row.domain,
    template: "app_store",
    status: row.status,
    default_locale: "en",
    use_browser_language: false,
    vapid_public: "",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    tags: [row.tag, row.country].filter((t) => t !== "—"),
  };
}

function emptyAggregate(pwa: Pwa): PwaAggregate {
  return {
    pwa,
    content: null,
    screenshots: [],
    reviews: [],
    recommended: [],
    tracker: null,
    geo_rules: [],
    tags: [],
    translations: [],
  };
}

function normalizePwaAggregate(raw: PwaAggregate): PwaAggregate {
  if (!raw.pwa) {
    throw new ApiException(
      { kind: "not_found", message: "PWA not found" },
      404,
    );
  }

  const tagNames = raw.pwa.tags?.length
    ? raw.pwa.tags
    : (raw.tags?.map((t) => t.name) ?? []);

  return {
    ...raw,
    pwa: { ...raw.pwa, tags: tagNames },
    screenshots: raw.screenshots ?? [],
    reviews: raw.reviews ?? [],
    recommended: raw.recommended ?? [],
    geo_rules: raw.geo_rules ?? [],
    tags: raw.tags ?? [],
    translations: raw.translations ?? [],
  };
}

export async function getPwa(id: number): Promise<PwaAggregate> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 100));
    const row = getPwaById(id);
    if (!row) {
      throw new ApiException(
        { kind: "not_found", message: "PWA not found" },
        404,
      );
    }
    return emptyAggregate(mockRowToPwa(row));
  }
  const data = await apiRequest<PwaAggregate>(API.pwa(id), {});
  return normalizePwaAggregate(data);
}

export async function createPwa(input: CreatePwaInput): Promise<PwaAggregate> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 300));
    const pwa: Pwa = {
      id: Date.now(),
      team_id: 1,
      name: input.name,
      domain_id: input.domain_id ?? null,
      domain_name: null,
      template: input.template,
      status: "draft",
      default_locale: input.default_locale ?? "en",
      use_browser_language: input.use_browser_language ?? false,
      vapid_public: "",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      tags: input.tags ?? [],
    };
    return {
      pwa,
      content: null,
      screenshots: [],
      reviews: [],
      recommended: [],
      tracker: null,
      geo_rules: [],
      tags: [],
      translations: [],
    };
  }
  return apiRequest<PwaAggregate>(API.pwas, {
    method: "POST",
    body: input,
  });
}

export async function updatePwa(
  id: number,
  input: UpdatePwaInput,
): Promise<PwaAggregate> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 200));
    throw new Error("Not implemented in mock");
  }
  return apiRequest<PwaAggregate>(API.pwa(id), {
    method: "PATCH",
    body: input,
  });
}

export async function setPwaStatus(
  id: number,
  status: PwaStatus,
): Promise<{ ok: boolean }> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 150));
    return { ok: true };
  }
  return apiRequest<{ ok: boolean }>(API.pwaStatus(id), {
    method: "POST",
    body: { status },
  });
}

export async function uploadWhitePage(
  id: number,
  file: File,
): Promise<{ white_page_asset_url: string }> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 200));
    return { white_page_asset_url: URL.createObjectURL(file) };
  }
  const formData = new FormData();
  formData.append("file", file);
  return apiRequest<{ white_page_asset_url: string }>(API.pwaWhitePage(id), {
    method: "POST",
    body: formData,
  });
}

export async function validatePwa(id: number): Promise<PwaValidateResponse> {
  if (MOCK_MODE) {
    await new Promise((r) => setTimeout(r, 100));
    return { ready: false, reason: "app name and icon are required" };
  }
  return apiRequest<PwaValidateResponse>(API.pwaValidate(id), {});
}

export async function duplicatePwa(id: number): Promise<PwaAggregate> {
  return apiRequest<PwaAggregate>(API.pwaDuplicate(id), {
    method: "POST",
  });
}

export async function deletePwa(id: number): Promise<{ ok: boolean }> {
  return apiRequest<{ ok: boolean }>(API.pwa(id), {
    method: "DELETE",
  });
}

export async function restorePwa(id: number): Promise<PwaAggregate> {
  return apiRequest<PwaAggregate>(API.pwaRestore(id), {
    method: "POST",
  });
}

// ─── AI ───────────────────────────────────────────────────────────────────────

export type AiGenerateInput = {
  prompt?: string;
  locale?: string;
  tone?: string;
  fields?: string[];
};

export type AiGenerateResponse = {
  content: Partial<
    Pick<
      PwaContent,
      "app_name" | "publisher" | "category" | "age_rating" | "main_description"
    >
  >;
};

export async function aiGenerateContent(
  id: number,
  input: AiGenerateInput,
): Promise<AiGenerateResponse> {
  return apiRequest<AiGenerateResponse>(API.pwaAiGenerate(id), {
    method: "POST",
    body: input,
  });
}

export type TranslationEntry = {
  field_path: string;
  value: string;
};

export type GetTranslationsResponse = {
  locale: string;
  translations: TranslationEntry[];
};

export async function getTranslations(
  id: number,
  locale: string,
): Promise<GetTranslationsResponse> {
  return apiRequest<GetTranslationsResponse>(API.pwaTranslations(id), {
    params: { locale },
  });
}

export type AiTranslateInput = {
  source_locale: string;
  target_locale: string;
  fields?: string[];
};

export type AiTranslateResponse = {
  locale: string;
  translations: TranslationEntry[];
};

export async function aiTranslate(
  id: number,
  input: AiTranslateInput,
): Promise<AiTranslateResponse> {
  return apiRequest<AiTranslateResponse>(API.pwaAiTranslate(id), {
    method: "POST",
    body: input,
  });
}

export async function putTranslations(
  id: number,
  locale: string,
  translations: TranslationEntry[],
): Promise<{ ok: boolean }> {
  return apiRequest<{ ok: boolean }>(API.pwaTranslation(id, locale), {
    method: "PUT",
    body: { translations },
  });
}

export async function deleteTranslation(
  id: number,
  locale: string,
): Promise<void> {
  await apiRequest<void>(API.pwaTranslation(id, locale), { method: "DELETE" });
}

export type AiReviewsInput = {
  count?: number;
  locale?: string;
  rating_min?: number;
  rating_max?: number;
  prompt?: string;
};

export type AiReviewsResponse = {
  reviews: ReviewInput[];
};

export async function aiGenerateReviews(
  id: number,
  input: AiReviewsInput,
): Promise<AiReviewsResponse> {
  return apiRequest<AiReviewsResponse>(API.pwaAiReviews(id), {
    method: "POST",
    body: input,
  });
}

export type AiAvatarInput = {
  seed?: string;
  style?: string;
};

export type AiAvatarResponse = {
  avatar_url: string;
};

export async function aiGenerateAvatar(
  id: number,
  input: AiAvatarInput,
): Promise<AiAvatarResponse> {
  return apiRequest<AiAvatarResponse>(API.pwaAiAvatar(id), {
    method: "POST",
    body: input,
  });
}

export type ApplyTemplateInput = {
  media_template_id: number;
  mode: "fill" | "overwrite";
};

export async function applyTemplate(
  id: number,
  input: ApplyTemplateInput,
): Promise<PwaAggregate> {
  return apiRequest<PwaAggregate>(API.pwaApplyTemplate(id), {
    method: "POST",
    body: input,
  });
}

// ─── Reference data ───────────────────────────────────────────────────────────

export type Locale = { code: string; name: string };
export type Country = { code: string; name: string };

export async function getLocales(): Promise<{ locales: Locale[] }> {
  return apiRequest<{ locales: Locale[] }>(API.locales, {});
}

export async function getCountries(): Promise<{ countries: Country[] }> {
  return apiRequest<{ countries: Country[] }>(API.countries, {});
}
