import type { ContentInput, TrackerInput } from "@/api/pwas";
import { normalizeAppStore } from "@/store/pwa-appstore-utils";
import type { Step2, Step3, Step4, PwaMeta } from "./use-pwa-create-store";

const DRAFT_PWA_NAME = "Черновик PWA";

export function resolvePwaName(meta: PwaMeta, step4: Step4): string {
  return step4.appName.trim() || meta.name.trim() || DRAFT_PWA_NAME;
}

export function buildContentInput(step4: Step4, step3: Step3): ContentInput {
  const appstore = normalizeAppStore(step4.appstore, step4.appstore);

  return {
    app_icon_url: step4.appIconUrl,
    app_name: step4.appName,
    publisher: step4.publisher,
    rating: step4.rating,
    rating_count: step4.ratingCount,
    age_rating: step4.ageRating,
    main_description: step4.mainDescription,
    downloads_count: step4.downloadsCount,
    last_updated_date: step4.lastUpdatedDate,
    category: step4.category,
    appstore,
    googleplay: step4.googleplay,
    browser_bar_color: step3.browserBarColor,
    install_button_loader: step3.buttonLoader,
  };
}

export function buildTrackerInput(step2: Step2, meta: PwaMeta): TrackerInput {
  return {
    multi_geo_enabled: step2.multiGeoEnabled,
    // tracker.use_browser_language — deprecated-дубль корневого pwas.use_browser_language,
    // рантайм его не читает; шлём то же значение, что и в корень (см. project_backend_gaps)
    use_browser_language: meta.useBrowserLanguage,
    fallback_url: step2.trackerUrl,
    offtarget_url: step2.offtargetUrl || null,
    ios_redirect_enabled: step2.iosRedirectEnabled,
    ios_redirect_url: step2.iosRedirectUrl || null,
    ios_app_url: step2.iosAppUrl || null,
    pass_get: step2.passGet,
    fullscreen: step2.fullscreen,
    cookies: step2.cookies,
    ignore_cloak: step2.ignoreCloak,
    traffic_back: step2.trafficBack,
    utm_source: step2.utmSource,
    ua_blacklist_enabled: step2.uaBlacklistEnabled,
    white_source: step2.whiteSource,
    white_redirect_url: step2.whiteRedirectUrl || null,
    white_page_asset_url: step2.whitePageAssetUrl,
    ua_blacklist_extra: step2.uaBlacklistExtra,
  };
}
