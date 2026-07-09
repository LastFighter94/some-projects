import type { ReviewDraft } from "@/store/use-pwa-create-store";
import type { RecommendedInput } from "@/api/pwas";
import {
  ArrowRight,
  CloudUpload,
  Info,
  Lock,
  MoreVertical,
  Share2,
  Smartphone,
  Tablet,
} from "lucide-react";
import { FractionalStars } from "./fractional-stars";
import { formatGpRating, reviewInitials } from "./preview-format";
import { resolveRecommendedRating } from "./preview-defaults";

export const GP_GREEN = "#01875f";
export const GP_TEXT = "#202124";
export const GP_TEXT_SEC = "#5F6368";
export const GP_DIVIDER = "#E8EAED";
export const GP_BAR_BG = "#E8EAED";

export function GpAppIcon({ appIconUrl }: { appIconUrl?: string }) {
  if (appIconUrl) {
    return (
      <img
        src={appIconUrl}
        alt=""
        className="size-9 shrink-0 rounded-[10px] object-cover"
      />
    );
  }

  return (
    <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-black">
      <span className="text-sm font-bold text-[#7CFFB2]">PWA</span>
    </div>
  );
}

export function GpSectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center justify-between gap-1">
      <h3 className="text-[9px] font-semibold text-[#202124] dark:text-[#E8EAED]">
        {title}
      </h3>
      <ArrowRight className="size-2.5 shrink-0 text-[#5F6368] dark:text-[#9AA0A6]" />
    </div>
  );
}

export function GpStars({
  rating,
  className,
  filledClassName = "text-[#01875f]",
}: {
  rating: number;
  className?: string;
  filledClassName?: string;
}) {
  return (
    <FractionalStars
      rating={rating}
      className={className}
      starClassName="text-[6px]"
      filledClassName={filledClassName}
      emptyClassName="text-[#E8EAED] dark:text-[#3C4043]"
    />
  );
}

type Dist = {
  star5: number;
  star4: number;
  star3: number;
  star2: number;
  star1: number;
};

const DIST_ORDER: (keyof Dist)[] = [
  "star5",
  "star4",
  "star3",
  "star2",
  "star1",
];

export function RatingBarChart({ dist }: { dist: Dist }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-0.5">
      {DIST_ORDER.map((key, i) => (
        <div key={key} className="flex items-center gap-1">
          <span className="w-2 shrink-0 text-right text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
            {5 - i}
          </span>
          <div className="h-[3px] min-w-0 flex-1 overflow-hidden rounded-full bg-[#E8EAED] dark:bg-[#3C4043]">
            <div
              className="h-full rounded-full bg-[#01875f]"
              style={{ width: `${Math.min(100, dist[key] * 100)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export function GpReviewCard({ review }: { review: ReviewDraft }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-start gap-1.5">
        {review.avatar_url ? (
          <img
            src={review.avatar_url}
            alt=""
            className="size-5 shrink-0 rounded-full object-cover"
          />
        ) : (
          <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#E8DEF8] text-[6px] font-medium text-[#4A4459]">
            {reviewInitials(review.author_name || "U")}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1">
            <span className="truncate text-[8px] font-medium text-[#202124] dark:text-[#E8EAED]">
              {review.author_name || "User"}
            </span>
            <MoreVertical className="size-2.5 shrink-0 text-[#5F6368] dark:text-[#9AA0A6]" />
          </div>
          <div className="flex items-center gap-1">
            <GpStars rating={review.rating} />
            <span className="text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
              {review.review_date}
            </span>
          </div>
        </div>
      </div>
      <p className="text-[7px] leading-[1.4] text-[#202124] dark:text-[#9AA0A6]">
        {review.text}
      </p>
      {(review.helpful_count > 0 || review.likes_count > 0) && (
        <p className="text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
          {review.helpful_count || review.likes_count} people found this review
          helpful
        </p>
      )}
    </div>
  );
}

/**
 * Google Play “Data security” block — static store UI chrome for preview only.
 * English copy is intentional: not from step4 admin data; app has no i18n layer.
 */
export function DataSafetyBlock() {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[7px] leading-[1.4] text-[#5F6368] dark:text-[#9AA0A6]">
        To manage security, you need to understand how developers collect your
        data and share it with third parties. Security and privacy practices may
        vary depending on how you use the app, as well as your region and age.
      </p>
      <div className="rounded-[8px] border border-[#E8EAED] p-2 dark:border-[#3C4043]">
        <div className="flex flex-col gap-2">
          <div className="flex items-start gap-1.5">
            <Share2 className="mt-0.5 size-2.5 shrink-0 text-[#5F6368] dark:text-[#9AA0A6]" />
            <div>
              <p className="text-[7px] font-medium text-[#202124] dark:text-[#E8EAED]">
                Data is not transferred to third parties.
              </p>
              <p className="text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
                Learn more about how developers claim to transfer data...
              </p>
            </div>
          </div>
          <div className="flex items-start gap-1.5">
            <CloudUpload className="mt-0.5 size-2.5 shrink-0 text-[#5F6368] dark:text-[#9AA0A6]" />
            <div>
              <p className="text-[7px] font-medium text-[#202124] dark:text-[#E8EAED]">
                This application may collect the following types of data:
              </p>
              <p className="text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
                Location, Personal Information, and 5 more
              </p>
            </div>
          </div>
          <div className="flex items-start gap-1.5">
            <Lock className="mt-0.5 size-2.5 shrink-0 text-[#5F6368] dark:text-[#9AA0A6]" />
            <p className="text-[7px] font-medium text-[#202124] dark:text-[#E8EAED]">
              Data is encrypted during transmission.
            </p>
          </div>
          <span className="text-[7px] font-medium text-[#01875f]">
            Read more
          </span>
        </div>
      </div>
    </div>
  );
}

export function RecommendedGrid({
  apps,
  categoryFallback,
}: {
  apps: RecommendedInput[];
  categoryFallback: string;
}) {
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-2">
      {apps.map((app) => (
        <div key={app.sort_order} className="flex min-w-0 items-center gap-1.5">
          {app.icon_url ? (
            <img
              src={app.icon_url}
              alt=""
              className="size-8 shrink-0 rounded-[8px] object-cover"
            />
          ) : (
            <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#1a1a1a]">
              <span className="text-[6px] font-bold text-[#7CFFB2]">PWA</span>
            </div>
          )}
          <div className="min-w-0">
            <p className="truncate text-[7px] font-medium text-[#202124] dark:text-[#E8EAED]">
              {app.name}
            </p>
            <p className="truncate text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
              {app.category || categoryFallback}
            </p>
            <p className="text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
              {formatGpRating(resolveRecommendedRating(app))}{" "}
              <span className="text-[#01875f]">★</span>
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function DeviceChips() {
  return (
    <div className="flex gap-1">
      <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E6F4EA] px-1.5 py-0.5 text-[6px] font-medium text-[#01875f] dark:bg-[#01875f] dark:text-white">
        <Smartphone className="size-2" />
        Telephone
      </span>
      <span className="inline-flex items-center gap-0.5 rounded-full border border-[#E8EAED] px-1.5 py-0.5 text-[6px] text-[#5F6368] dark:border-[#3C4043] dark:bg-[#2D2D2D] dark:text-[#9AA0A6]">
        <Tablet className="size-2" />
        Tablet
      </span>
    </div>
  );
}

export function VerifiedNote() {
  return (
    <div className="flex items-center gap-0.5 text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
      <span>Rating and reviews verified</span>
      <Info className="size-2" />
    </div>
  );
}

/**
 * Google Play page footer — static store UI chrome for preview only.
 * English copy is intentional: not from step4 admin data; app has no i18n layer.
 */
export function GpFooter() {
  const link = "text-[6px] text-[#5F6368] dark:text-[#9AA0A6] leading-[1.6]";
  return (
    <div className="flex flex-col gap-2 border-t border-[#E8EAED] pt-2 dark:border-[#3C4043]">
      <div>
        <p className="text-[7px] font-medium text-[#202124] dark:text-[#E8EAED]">
          Google Play
        </p>
        <p className={link}>Play Pass · Play Points · Gift cards</p>
        <p className={link}>Use · Refund Policy</p>
      </div>
      <div>
        <p className="text-[7px] font-medium text-[#202124] dark:text-[#E8EAED]">
          Children and family
        </p>
        <p className={link}>A Guide for Parents · Family Sharing</p>
      </div>
      <p className={link}>Terms of Use · Confidentiality · About Google Play</p>
      <p className={link}>For developers · Google Store</p>
      <p className="text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
        All prices include VAT.
      </p>
    </div>
  );
}
