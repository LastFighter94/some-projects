import { Monitor, Share2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { AndroidDescriptionModal } from "./android-description-modal";
import { AndroidReviewsModal } from "./android-reviews-modal";
import {
  DEFAULT_ANDROID_REVIEWS,
  PREVIEW_DEFAULT_AGE_RATING,
  PREVIEW_DEFAULT_APP_NAME,
  PREVIEW_DEFAULT_CATEGORY,
  PREVIEW_DEFAULT_PUBLISHER,
  previewDefaultAndroidDescription,
} from "./preview-defaults";
import {
  formatGpRating,
  formatGpReviewCount,
  SCROLL_HIDE,
} from "./preview-format";
import {
  DataSafetyBlock,
  DeviceChips,
  GpFooter,
  GpReviewCard,
  GpSectionHeader,
  GpStars,
  RatingBarChart,
  RecommendedGrid,
  VerifiedNote,
} from "./android-frame-utils";
import { PreviewInstallSpinner } from "./preview-install-spinner";
import { PREVIEW_INSTALL_BTN_HEIGHT } from "./preview-install-constants";
import { usePreviewContentFields } from "./use-preview-content";
import { usePreviewInstallState } from "./use-preview-install-state";

export function AndroidFrame() {
  const [descriptionOpen, setDescriptionOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const {
    buttonLoader,
    step4,
    appName: appNameRaw,
    publisher: publisherRaw,
    category: categoryLabel,
    ageRating: ageRatingRaw,
    lastUpdatedDate,
    mainDescription,
    sortedReviews,
    sortedRecommended,
    sortedScreenshots,
  } = usePreviewContentFields();
  const { googleplay } = step4;

  const appName = appNameRaw || PREVIEW_DEFAULT_APP_NAME;
  const publisher = publisherRaw || PREVIEW_DEFAULT_PUBLISHER;
  const rating = step4.rating;
  const ratingCountLabel = formatGpReviewCount(step4.ratingCount);
  const downloadsCount = step4.downloadsCount;
  const ageRating = ageRatingRaw || PREVIEW_DEFAULT_AGE_RATING;
  const categoryFallback = categoryLabel || PREVIEW_DEFAULT_CATEGORY;
  const description =
    mainDescription.trim() || previewDefaultAndroidDescription(appName);
  const descriptionPreview = description.split("\n")[0] || description;

  const allReviews =
    sortedReviews.length > 0 ? sortedReviews : DEFAULT_ANDROID_REVIEWS;
  const reviews = allReviews.slice(0, 2);

  const recommended = sortedRecommended.slice(0, 6);

  const useSpinnerLoader = buttonLoader === "spinner";
  const {
    isInstalling,
    isInstalled,
    startInstall,
    cancelInstall,
    uninstall,
    installSession,
  } = usePreviewInstallState(useSpinnerLoader);

  function handleInstallClick() {
    if (isInstalling && useSpinnerLoader) {
      cancelInstall();
      return;
    }
    if (useSpinnerLoader && !isInstalled) {
      startInstall();
    }
  }

  function renderInstallControls() {
    if (isInstalled && useSpinnerLoader) {
      return (
        <div
          className={cn(
            "flex w-full gap-1",
            PREVIEW_INSTALL_BTN_HEIGHT.android,
          )}
        >
          <button
            type="button"
            onClick={uninstall}
            className={cn(
              "flex flex-1 cursor-pointer items-center justify-center rounded-[4px] border border-[#E8EAEC] bg-white text-[9px] font-medium leading-none text-[#202124] dark:border-[#3C4043] dark:bg-[#1F1F1F] dark:text-[#E8EAED]",
              PREVIEW_INSTALL_BTN_HEIGHT.android,
            )}
          >
            Удалить
          </button>
          <button
            type="button"
            className={cn(
              "flex flex-1 cursor-pointer items-center justify-center rounded-[4px] bg-[#01875F] text-[9px] font-medium leading-none text-white",
              PREVIEW_INSTALL_BTN_HEIGHT.android,
            )}
          >
            Открыть
          </button>
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={handleInstallClick}
        className={cn(
          "flex w-full cursor-pointer items-center justify-center rounded-[4px] text-[9px] font-medium leading-none",
          PREVIEW_INSTALL_BTN_HEIGHT.android,
          isInstalling && useSpinnerLoader
            ? "bg-transparent"
            : "bg-[#01875F] text-white",
        )}
      >
        {isInstalling && useSpinnerLoader ? (
          <PreviewInstallSpinner
            key={installSession}
            variant="android"
            interactive={false}
            className={cn("aspect-square", PREVIEW_INSTALL_BTN_HEIGHT.android)}
            onPause={cancelInstall}
          />
        ) : (
          "Install"
        )}
      </button>
    );
  }

  return (
    <div className="relative h-[416px] w-[200px]">
      {/* Phone frame */}
      <div className="absolute inset-0 overflow-hidden rounded-[32px] bg-[#1a1a1a] shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
        <div className="absolute inset-y-[8%] left-0 w-[3px] rounded-r bg-gradient-to-b from-[#808080] via-[#f6f6f6] to-[#595959]" />
        <div className="absolute inset-y-[8%] right-0 w-[3px] rounded-l bg-gradient-to-b from-[#808080] via-[#f6f6f6] to-[#595959]" />
        <div className="absolute right-[-2px] top-[27%] h-[8%] w-[3px] rounded-l bg-gradient-to-b from-[#f7f7f7] via-[#999] to-[#f5f5f5]" />
        <div className="absolute left-[-2px] top-[40%] h-[13%] w-[3px] rounded-r bg-gradient-to-b from-[#f1f1f1] via-[#999] to-[#e6e6e6]" />
      </div>

      {/* Screen */}
      <div className="absolute inset-[6px] overflow-hidden rounded-[26px] bg-white dark:bg-[#1F1F1F]">
        <div className="absolute left-1/2 top-2 z-10 h-[10px] w-[10px] -translate-x-1/2 rounded-full bg-[#080808] shadow-[inset_0_0_2px_rgba(255,255,255,0.1)]" />

        <div
          className={`h-full overflow-y-auto overscroll-y-contain bg-white pt-5 dark:bg-[#1F1F1F] ${SCROLL_HIDE}`}
        >
          {/* Header */}
          <div className="flex items-center gap-2 px-2 pt-1">
            {step4.appIconUrl ? (
              <img
                src={step4.appIconUrl}
                alt=""
                className="size-10 shrink-0 rounded-xl object-cover"
              />
            ) : (
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#1a1a1a]">
                <span className="text-[9px] font-bold text-[#7CFFB2]">PWA</span>
              </div>
            )}
            <div className="min-w-0 flex flex-col gap-0.5">
              <span className="truncate text-[11px] font-bold text-[#202124] dark:text-[#E8EAED]">
                {appName}
              </span>
              <span className="truncate text-[9px] font-medium text-[#01875f]">
                {publisher}
              </span>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-2 grid grid-cols-3 divide-x divide-[#E8EAED] px-2 text-center dark:divide-[#3C4043]">
            <div className="flex flex-col items-center gap-0.5 px-0.5">
              <div className="flex items-center gap-0.5">
                <span className="text-[9px] font-bold text-[#202124] dark:text-[#E8EAED]">
                  {formatGpRating(rating)}
                </span>
                <span className="text-[8px] text-[#01875f]">★</span>
              </div>
              <span className="text-[6px] leading-tight text-[#5F6368] dark:text-[#9AA0A6]">
                Reviews {ratingCountLabel}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center gap-0.5 px-0.5">
              <span className="text-[8px] font-bold text-[#202124] dark:text-[#E8EAED]">
                {downloadsCount}
              </span>
              <span className="text-[6px] leading-tight text-[#5F6368] dark:text-[#9AA0A6]">
                (number of downloads)
              </span>
            </div>
            <div className="flex flex-col items-center gap-0.5 px-0.5">
              <span className="flex size-4 items-center justify-center rounded-full border border-[#01875F] text-[8px] font-medium text-[#01875F]">
                {ageRating.replace("+", "")}
              </span>
              <span className="text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
                {ageRating}
              </span>
            </div>
          </div>

          {/* Install + Share */}
          <div className="px-2 flex flex-col gap-2 py-3">
            {renderInstallControls()}
            <div className="flex justify-center gap-1 text-[8px] font-medium text-[#01875f]">
              <Share2 className="size-2.5" />
              <span>Share</span>
            </div>
            <div className="flex items-center justify-start gap-1 text-[7px] text-[#5F6368] dark:text-[#9AA0A6]">
              <Monitor className="size-2.5" />
              <span>Devices</span>
            </div>
          </div>

          {/* Screenshots */}
          <div
            className={`mt-2 flex h-[72px] shrink-0 gap-1 overflow-x-auto px-2 pb-1 ${SCROLL_HIDE}`}
          >
            {sortedScreenshots.length > 0
              ? sortedScreenshots
                  .slice(0, 4)
                  .map((s) => (
                    <img
                      key={s.sort_order}
                      src={s.url}
                      alt=""
                      className="h-[72px] w-[40px] shrink-0 rounded-[4px] object-cover"
                    />
                  ))
              : [0, 1, 2, 3].map((slot) => (
                  <div
                    key={slot}
                    className="flex h-[72px] w-[40px] shrink-0 items-center justify-center rounded-[4px] bg-[#1a1a1a]"
                  >
                    <span className="-rotate-[20deg] text-[8px] font-extrabold text-[#7CFFB2]">
                      PWA
                    </span>
                  </div>
                ))}
          </div>

          {/* Description */}
          <button
            type="button"
            onClick={() => setDescriptionOpen(true)}
            className="mt-2 w-full space-y-1 px-2 text-left"
          >
            <GpSectionHeader title="Description" />
            <p className="line-clamp-3 text-[7px] leading-[1.4] text-[#5F6368] dark:text-[#9AA0A6]">
              {descriptionPreview} ...
            </p>
          </button>

          {/* Last update + category */}
          {(lastUpdatedDate.trim() || categoryLabel.trim()) && (
            <section className="mt-2 space-y-1 px-2">
              {lastUpdatedDate.trim() && (
                <>
                  <p className="text-[8px] font-medium text-[#202124] dark:text-[#E8EAED]">
                    Last update
                  </p>
                  <p className="text-[7px] text-[#5F6368] dark:text-[#9AA0A6]">
                    {lastUpdatedDate}
                  </p>
                </>
              )}
              {categoryLabel.trim() && (
                <span className="inline-block rounded-full border border-[#E8EAED] px-2 py-0.5 text-[7px] text-[#5F6368] dark:border-[#3C4043] dark:text-[#9AA0A6]">
                  {categoryLabel}
                </span>
              )}
            </section>
          )}

          {/* Data security */}
          {googleplay.dataSafety.enabled && (
            <section className="mt-3 space-y-1.5 px-2">
              <GpSectionHeader title="Data security" />
              <DataSafetyBlock />
            </section>
          )}

          {/* Rating and reviews */}
          <section className="mt-3 space-y-1.5 px-2">
            <GpSectionHeader title="Rating and reviews" />
            <VerifiedNote />
            <DeviceChips />
            <div className="flex items-start gap-2 pt-1">
              <div className="shrink-0">
                <p className="text-[18px] font-medium leading-none text-[#202124] dark:text-[#E8EAED]">
                  {formatGpRating(rating)}
                </p>
                <GpStars rating={rating} className="mt-0.5" />
                <p className="mt-0.5 text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
                  {ratingCountLabel} reviews
                </p>
              </div>
              <RatingBarChart dist={googleplay.ratingDistribution} />
            </div>
            <div className="mt-2 space-y-2">
              {reviews.map((review) => (
                <GpReviewCard key={review.sort_order} review={review} />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setReviewsOpen(true)}
              className="text-[8px] font-medium text-[#01875f] z-1"
            >
              All reviews
            </button>
          </section>

          {/* Recommended */}
          {recommended.length > 0 && (
            <section className="mt-3 space-y-1.5 px-2">
              <GpSectionHeader title="Other interesting applications" />
              <RecommendedGrid
                apps={recommended}
                categoryFallback={categoryFallback}
              />
            </section>
          )}

          {/* Footer */}
          <div className="mt-3 px-2 pb-3">
            <GpFooter />
          </div>
        </div>

        {descriptionOpen && (
          <AndroidDescriptionModal
            appName={appName}
            description={description}
            appIconUrl={step4.appIconUrl}
            onClose={() => setDescriptionOpen(false)}
          />
        )}

        {reviewsOpen && (
          <AndroidReviewsModal
            appName={appName}
            reviews={allReviews}
            appIconUrl={step4.appIconUrl}
            onClose={() => setReviewsOpen(false)}
          />
        )}
      </div>
    </div>
  );
}
