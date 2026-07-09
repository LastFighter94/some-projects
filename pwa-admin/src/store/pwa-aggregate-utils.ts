import type { PwaAggregate } from "@/api/pwas";
import { normalizeAppStore } from "@/store/pwa-appstore-utils";
import type { PwaCreateState } from "./use-pwa-create-store";

type StoreSlice = Pick<
  PwaCreateState,
  "draftId" | "meta" | "step1" | "step2" | "step3" | "step4"
>;

export function aggregateToStoreSlice(
  aggregate: PwaAggregate,
  initial: StoreSlice,
): StoreSlice {
  const {
    pwa,
    content,
    screenshots,
    reviews,
    recommended,
    tracker,
    geo_rules,
  } = aggregate;

  const defaultLocale =
    pwa.default_locale?.trim() || initial.meta.defaultLocale || "en";
  const extraTranslationLocales = [
    ...new Set(
      (aggregate.translations ?? [])
        .map((t) => t.locale.trim())
        .filter((l) => l !== "" && l !== defaultLocale),
    ),
  ];

  return {
    draftId: pwa.id,
    meta: {
      name: pwa.name,
      defaultLocale,
      useBrowserLanguage: pwa.use_browser_language,
      tags: pwa.tags ?? [],
      translationLocales: [defaultLocale, ...extraTranslationLocales],
    },
    step1: {
      ...initial.step1,
      mode: "select",
      selectedDomainId: pwa.domain_id,
    },
    step2: {
      ...initial.step2,
      multiGeoEnabled: tracker?.multi_geo_enabled ?? false,
      geoRules:
        geo_rules?.map((g) => ({
          geo: g.geo,
          target_url: g.target_url,
          sort_order: g.sort_order,
        })) ?? [],
      trackerUrl: tracker?.fallback_url ?? "",
      offtargetUrl: tracker?.offtarget_url ?? "",
      iosRedirectEnabled: tracker?.ios_redirect_enabled ?? false,
      iosRedirectUrl: tracker?.ios_redirect_url ?? "",
      iosAppUrl: tracker?.ios_app_url ?? "",
      passGet: tracker?.pass_get ?? false,
      fullscreen: tracker?.fullscreen ?? false,
      cookies: tracker?.cookies ?? false,
      ignoreCloak: tracker?.ignore_cloak ?? false,
      trafficBack: tracker?.traffic_back ?? false,
      utmSource: tracker?.utm_source ?? false,
      whiteSource: tracker?.white_source ?? "none",
      whiteRedirectUrl: tracker?.white_redirect_url ?? "",
      whitePageFile: null,
      whitePageAssetUrl: tracker?.white_page_asset_url ?? null,
      uaBlacklistEnabled: tracker?.ua_blacklist_enabled ?? false,
      uaBlacklistExtra: tracker?.ua_blacklist_extra ?? [],
    },
    step3: {
      template: pwa.template,
      mediaTemplateId: null,
      browserBarColor:
        content?.browser_bar_color ?? initial.step3.browserBarColor,
      buttonLoader:
        content?.install_button_loader ?? initial.step3.buttonLoader,
    },
    step4: {
      ...initial.step4,
      appName: content?.app_name ?? "",
      appIconUrl: content?.app_icon_url ?? "",
      appIconFile: null,
      publisher: content?.publisher ?? "",
      rating: content?.rating ?? initial.step4.rating,
      ratingCount: content?.rating_count ?? 0,
      ageRating: content?.age_rating ?? "",
      mainDescription: content?.main_description ?? "",
      downloadsCount: content?.downloads_count ?? "",
      lastUpdatedDate: content?.last_updated_date ?? "",
      category: content?.category ?? "",
      screenshots:
        screenshots?.map((s) => ({
          url: s.url,
          platform: s.platform,
          sort_order: s.sort_order,
        })) ?? [],
      reviews:
        reviews?.map((r) => ({
          author_name: r.author_name,
          avatar_url: r.avatar_url,
          review_date: r.review_date,
          rating: r.rating,
          title: r.title,
          text: r.text,
          helpful_count: r.helpful_count,
          likes_count: r.likes_count,
          reply_author: r.reply_author,
          reply_date: r.reply_date,
          reply_text: r.reply_text,
          sort_order: r.sort_order,
        })) ?? [],
      recommended:
        recommended?.map((r) => ({
          icon_url: r.icon_url,
          name: r.name,
          link: r.link,
          category: r.category,
          sort_order: r.sort_order,
        })) ?? [],
      appstore: normalizeAppStore(content?.appstore, initial.step4.appstore),
      googleplay: {
        ...initial.step4.googleplay,
        ...(content?.googleplay as object | null | undefined),
      },
    },
  };
}
