import {
  Accessibility,
  ChevronDown,
  Mic,
  Smartphone,
  Subtitles,
  Type,
  ZoomIn,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  formatIosRating,
  formatIosRatingCount,
  SCROLL_HIDE,
} from "./preview-format";
import { ReviewCard, SectionHeader, Stars } from "./ios-frame-utils";
import { IosInstallPopup } from "./ios-install-popup";
import { IosNotificationsModal } from "./ios-notifications-modal";
import { PreviewInstallSpinner } from "./preview-install-spinner";
import { PREVIEW_INSTALL_BTN_HEIGHT } from "./preview-install-constants";
import { usePreviewContentFields } from "./use-preview-content";
import { usePreviewInstallState } from "./use-preview-install-state";
import {
  PREVIEW_DEFAULT_AGE_RATING,
  PREVIEW_DEFAULT_APP_NAME,
  PREVIEW_DEFAULT_CATEGORY,
  PREVIEW_DEFAULT_CATEGORY_POSITION,
  PREVIEW_DEFAULT_DEMO_REVIEW,
  PREVIEW_DEFAULT_INSTALL_TAGLINE,
  PREVIEW_DEFAULT_PUBLISHER,
  PREVIEW_DEFAULT_WHATS_NEW_RELEASE,
  PREVIEW_DEFAULT_WHATS_NEW_VERSION,
  previewDefaultDescription,
} from "./preview-defaults";

const ACCESSIBILITY_ITEMS = [
  { key: "voiceOver" as const, label: "VoiceOver", Icon: Mic },
  { key: "zoom" as const, label: "Zoom", Icon: ZoomIn },
  { key: "dynamicType" as const, label: "Dynamic Type", Icon: Type },
  {
    key: "subtitlesCaptioning" as const,
    label: "Subtitles",
    Icon: Subtitles,
  },
];

export function IosFrame() {
  const [installOpen, setInstallOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const {
    buttonLoader,
    step4,
    appName: appNameRaw,
    publisher: publisherRaw,
    category: categoryRaw,
    ageRating: ageRatingRaw,
    lastUpdatedDate,
    mainDescription,
    sortedReviews,
    sortedRecommended,
    sortedScreenshots,
  } = usePreviewContentFields();
  const { appstore } = step4;

  const appName = appNameRaw || PREVIEW_DEFAULT_APP_NAME;
  const publisher = publisherRaw || PREVIEW_DEFAULT_PUBLISHER;
  const rating = step4.rating;
  const ratingCountLabel = formatIosRatingCount(step4.ratingCount);
  const ageRating = ageRatingRaw || PREVIEW_DEFAULT_AGE_RATING;
  const category = categoryRaw || PREVIEW_DEFAULT_CATEGORY;
  const categoryPosition =
    appstore.categoryPosition || PREVIEW_DEFAULT_CATEGORY_POSITION;
  const description = mainDescription || previewDefaultDescription(appName);

  const reviews =
    sortedReviews.length > 0 ? sortedReviews : [PREVIEW_DEFAULT_DEMO_REVIEW];

  const whatsNew = appstore.whatsNew;
  const accessibility = appstore.accessibility;
  const enabledAccessibility = ACCESSIBILITY_ITEMS.filter(
    (item) => accessibility[item.key],
  );

  const infoRows = [
    { label: "Seller", value: publisher },
    { label: "Updated", value: lastUpdatedDate },
    { label: "Size", value: appstore.size },
    { label: "Installations", value: step4.downloadsCount },
    {
      label: "Current version",
      value:
        appstore.currentVersion ||
        whatsNew.version ||
        PREVIEW_DEFAULT_WHATS_NEW_VERSION,
    },
    { label: "Age Rating", value: ageRating },
    { label: "Developer", value: publisher },
    ...(appstore.information.enabled
      ? appstore.information.rows
          .filter((row) => row.key && row.value)
          .map((row) => ({ label: row.key, value: row.value }))
      : []),
  ].filter((row) => row.value);

  const recommended = sortedRecommended.slice(0, 5);
  const installTagline =
    mainDescription.trim() || PREVIEW_DEFAULT_INSTALL_TAGLINE;

  const useSpinnerLoader = buttonLoader === "spinner";
  const {
    isInstalling,
    isInstalled,
    startInstall,
    cancelInstall,
    installSession,
  } = usePreviewInstallState(useSpinnerLoader);

  const getBtnClass = cn(
    "inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full text-[9px] font-semibold leading-none",
    PREVIEW_INSTALL_BTN_HEIGHT.ios,
  );

  function handleMainGetClick() {
    if (useSpinnerLoader) {
      startInstall();
      setInstallOpen(true);
      return;
    }
    setInstallOpen(true);
  }

  function renderMainInstallControl() {
    if (isInstalling && useSpinnerLoader) {
      return (
        <PreviewInstallSpinner
          key={installSession}
          variant="ios"
          className="size-[18px]"
          onPause={cancelInstall}
        />
      );
    }

    if (isInstalled && useSpinnerLoader) {
      return (
        <button
          type="button"
          onClick={() => setNotificationsOpen(true)}
          className={cn(getBtnClass, "w-fit bg-[#007AFF] px-2.5 text-white")}
        >
          Open
        </button>
      );
    }

    return (
      <button
        type="button"
        onClick={handleMainGetClick}
        className={cn(getBtnClass, "w-fit bg-[#007AFF] px-2.5 text-white")}
      >
        Get
      </button>
    );
  }

  const getBtnSmallClass =
    "shrink-0 cursor-pointer rounded-full bg-[#F2F2F7] px-2 py-0.5 text-[8px] font-semibold text-[#007AFF] dark:bg-[#2C2C2E] dark:text-[#0A84FF]";

  return (
    <div className="relative h-[416px] w-[200px] overflow-hidden rounded-[35px] border-[6px] border-[#1a1a1a] bg-black shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
      <div className="absolute left-1/2 top-1 z-10 h-[18px] w-[60px] -translate-x-1/2 rounded-[14px] bg-black" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[29px] bg-white pt-6 dark:bg-black">
        <div
          className={`min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain ${SCROLL_HIDE}`}
        >
          {/* App header */}
          <div className="flex items-center gap-2 px-3">
            {step4.appIconUrl ? (
              <img
                src={step4.appIconUrl}
                alt=""
                className="size-12 shrink-0 rounded-[12px] object-cover"
              />
            ) : (
              <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-black">
                <span className="text-sm font-bold text-[#7CFFB2]">PWA</span>
              </div>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-1 overflow-hidden">
              <span className="truncate text-sm font-semibold text-[#0A0A0A] dark:text-white">
                {appName}
              </span>
              <span className="truncate text-[10px] text-[#8E8E93]">
                {publisher}
              </span>
              {renderMainInstallControl()}
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-2 grid grid-cols-4 gap-0 overflow-hidden border-y border-[#E5E5E5] p-2 dark:border-[#38383A]">
            <div className="flex min-w-0 flex-col items-center justify-between gap-0.5 overflow-hidden px-0.5">
              <span className="block w-full truncate text-center text-[7px] uppercase text-[#8E8E93]">
                {ratingCountLabel} Rating
              </span>
              <span className="text-xs font-semibold text-[#0A0A0A] dark:text-white">
                {formatIosRating(rating)}
              </span>
              <Stars rating={rating} className="mb-0.5" />
            </div>
            <div className="flex min-w-0 flex-col items-center justify-between gap-0.5 overflow-hidden px-0.5">
              <span className="block w-full truncate text-center text-[7px] uppercase text-[#8E8E93]">
                Age
              </span>
              <span className="text-xs font-semibold text-[#0A0A0A] dark:text-white">
                {ageRating}
              </span>
              <span className="block w-full truncate text-center text-[7px] text-[#8E8E93]">
                In-App Controls
              </span>
            </div>
            <div className="flex min-w-0 flex-col items-center justify-between gap-0.5 overflow-hidden px-0.5">
              <span className="block w-full truncate text-center text-[7px] uppercase text-[#8E8E93]">
                Rating
              </span>
              <span className="text-xs font-semibold text-[#0A0A0A] dark:text-white">
                {categoryPosition}
              </span>
              <span className="block w-full truncate text-center text-[7px] text-[#8E8E93]">
                {category}
              </span>
            </div>
            <div className="flex min-w-0 flex-col items-center justify-between gap-0.5 overflow-hidden px-0.5">
              <span className="block w-full truncate text-center text-[7px] uppercase text-[#8E8E93]">
                Developer
              </span>
              <Smartphone className="size-3 shrink-0 text-[#8E8E93]" />
              <span className="block w-full truncate text-center text-[7px] text-[#8E8E93]">
                {publisher}
              </span>
            </div>
          </div>

          {/* Screenshots */}
          <div
            className={`mt-2 flex h-[222px] gap-[2px] px-[2px] overflow-x-auto ${SCROLL_HIDE}`}
          >
            {sortedScreenshots.length > 0
              ? sortedScreenshots.map((s) => (
                  <img
                    key={s.sort_order}
                    src={s.url}
                    alt=""
                    className="h-full flex-1 rounded-sm object-cover"
                  />
                ))
              : [0, 1].map((slot) => (
                  <div
                    key={slot}
                    className="relative flex h-full flex-1 items-center justify-center overflow-hidden rounded-sm bg-black"
                  >
                    <span className="-rotate-[20deg] text-2xl font-extrabold text-[#7CFFB2]">
                      PWA
                    </span>
                  </div>
                ))}
          </div>

          {/* Device selector */}
          <div className="flex items-center justify-between border-b border-[#E5E5E5] gap-3 px-3 py-1.5 text-[9px] text-[#8E8E93] dark:border-[#38383A]">
            <div className="flex items-center gap-1">
              <Smartphone className="mb-0.5 size-2.5" />
              <span>iPhone</span>
            </div>
            <ChevronDown className="size-2.5" />
          </div>

          {/* Description */}
          <section className="flex flex-col gap-3 space-y-1 px-3 pt-3">
            <p className="text-[8px] leading-[1.4] text-[#0A0A0A] dark:text-white">
              {description}{" "}
              <span className="float-right text-[#007AFF] dark:text-[#0A84FF]">
                more
              </span>
            </p>
            <div>
              <p className="truncate text-[8px] text-[#007AFF] dark:text-[#0A84FF]">
                {publisher}
              </p>
              <p className="text-[7px] text-[#8E8E93]">Developer</p>
            </div>
          </section>

          {/* Ratings & Reviews */}
          <section className="mt-4 flex flex-col gap-2 px-3">
            <SectionHeader title="Ratings & Reviews" />
            <div className="flex items-center justify-between gap-3">
              <span className="text-[22px] font-bold leading-none text-[#0A0A0A] dark:text-white">
                {formatIosRating(rating)}
              </span>
              <div className="min-w-0 flex flex-col items-end">
                <Stars
                  rating={rating}
                  className="gap-0"
                  starClassName="text-[12px]"
                  filledClassName="text-[#0A0A0A] dark:text-white"
                />
                <p className="mt-0.5 text-[7px] text-[#8E8E93]">
                  {ratingCountLabel} Ratings
                </p>
              </div>
            </div>
            <p className="text-[8px] font-semibold text-[#0A0A0A] dark:text-white">
              Most Helpful Reviews
            </p>
            <div
              className={`flex gap-2 overflow-x-auto p-2 m-[-8px] ${SCROLL_HIDE}`}
            >
              {reviews.map((review) => (
                <ReviewCard key={review.sort_order} review={review} />
              ))}
            </div>
          </section>

          {/* What's New */}
          {whatsNew.enabled && (
            <section className="mt-4 flex flex-col gap-1 px-3">
              <SectionHeader title="What's New" />
              <div className="flex items-center justify-between text-[7px] text-[#8E8E93]">
                <span>
                  Version{" "}
                  {whatsNew.version || PREVIEW_DEFAULT_WHATS_NEW_VERSION}
                </span>
                <span>
                  {whatsNew.releaseDate || PREVIEW_DEFAULT_WHATS_NEW_RELEASE}
                </span>
              </div>
              <p className="text-[8px] leading-[1.4] text-[#0A0A0A] dark:text-white">
                {whatsNew.text || description}
              </p>
            </section>
          )}

          {/* Accessibility */}
          {accessibility.enabled && (
            <section className="mt-4 flex flex-col gap-1 px-3">
              <SectionHeader title="Accessibility" />
              <p className="text-[8px] leading-[1.4] text-[#0A0A0A] dark:text-white">
                The developers indicated that this app supports the following
                accessibility features.{" "}
                <span className="text-[#007AFF] dark:text-[#0A84FF]">
                  Learn more
                </span>
              </p>
              {enabledAccessibility.length > 0 && (
                <div className="flex flex-col gap-2 rounded-[10px] p-3 shadow-[0px_0px_9px_0px_#A6A6A640] dark:shadow-none dark:bg-[#1C1C1E]">
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="flex size-5 items-center justify-center rounded-full bg-[#007AFF]">
                      <Accessibility className="size-3 text-white" />
                    </div>
                    <p className="text-[8px] font-semibold text-[#0A0A0A] dark:text-white">
                      Supported Features
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {enabledAccessibility.map(({ key, label, Icon }) => (
                      <div
                        key={key}
                        className="flex items-center justify-center min-w-0 items-center gap-1"
                      >
                        <Icon className="size-2.5 shrink-0 text-[#007AFF] dark:text-[#0A84FF]" />
                        <span className="truncate text-[7px] text-[#0A0A0A] dark:text-white">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Information */}
          {infoRows.length > 0 && (
            <section className="mt-4 px-3">
              <h3 className="mb-2 text-[11px] font-semibold text-[#0A0A0A] dark:text-white">
                Information
              </h3>
              <div>
                {infoRows.map((row, i) => (
                  <div
                    key={row.label}
                    className={cn(
                      "flex items-start justify-between gap-2 border-b py-1.5",
                      i === infoRows.length - 1
                        ? "border-transparent"
                        : "border-[#E5E5E5] dark:border-[#38383A]",
                    )}
                  >
                    <span className="shrink-0 text-[8px] text-[#8E8E93]">
                      {row.label}
                    </span>
                    <span className="min-w-0 truncate text-right text-[8px] text-[#0A0A0A] dark:text-white">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Top 5 */}
          {recommended.length > 0 && (
            <section className="mt-4 space-y-2 px-3 pb-4">
              <SectionHeader title="Top 5" />
              <div className="space-y-2">
                {recommended.map((app) => (
                  <div key={app.sort_order} className="flex items-center gap-2">
                    {app.icon_url ? (
                      <img
                        src={app.icon_url}
                        alt=""
                        className="size-9 shrink-0 rounded-[8px] object-cover"
                      />
                    ) : (
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] bg-black">
                        <span className="text-[7px] font-bold text-[#7CFFB2]">
                          PWA
                        </span>
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[9px] font-semibold text-[#0A0A0A] dark:text-white">
                        {app.name}
                      </p>
                      <p className="truncate text-[7px] text-[#8E8E93]">
                        {app.category || category}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setInstallOpen(true)}
                      className={getBtnSmallClass}
                    >
                      Get
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="h-3" />
        </div>

        {installOpen && !isInstalled && (
          <IosInstallPopup
            appName={appName}
            tagline={installTagline}
            appIconUrl={step4.appIconUrl}
            onClose={() => setInstallOpen(false)}
          />
        )}

        {notificationsOpen && (
          <IosNotificationsModal
            appName={appName}
            onClose={() => setNotificationsOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
