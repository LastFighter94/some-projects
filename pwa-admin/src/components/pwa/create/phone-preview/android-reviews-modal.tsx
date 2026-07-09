import type { ReviewDraft } from "@/store/use-pwa-create-store";
import { MoreVertical, X } from "lucide-react";
import { GpAppIcon, GpStars } from "./android-frame-utils";
import { SCROLL_HIDE } from "./preview-format";
import { reviewInitials } from "./preview-format";
import { DEFAULT_ANDROID_REVIEWS } from "./preview-defaults";

export { DEFAULT_ANDROID_REVIEWS };

type Props = {
  appName: string;
  reviews: ReviewDraft[];
  appIconUrl?: string;
  onClose: () => void;
};

function ReviewItem({ review }: { review: ReviewDraft }) {
  const helpfulCount = review.helpful_count || 0;

  return (
    <div className="flex flex-col gap-2 border-b border-[#E8EAED] py-2 last:border-b-0 dark:border-[#3C4043]">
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

      <p className="mt-1 text-[7px] leading-[1.4] text-[#202124] dark:text-[#9AA0A6]">
        {review.text}
      </p>

      <div className="mt-1.5 flex items-center justify-between gap-1">
        <span className="text-[6px] text-[#5F6368] dark:text-[#9AA0A6]">
          {helpfulCount > 0
            ? `${helpfulCount} people found this review helpful`
            : "Was this review helpful?"}
        </span>
        <div className="flex shrink-0 gap-1">
          <span className="rounded-full border border-[#E8EAED] px-1.5 py-0.5 text-[6px] text-[#202124] dark:border-[#3C4043] dark:text-[#9AA0A6]">
            Yes
          </span>
          <span className="rounded-full border border-[#E8EAED] px-1.5 py-0.5 text-[6px] text-[#202124] dark:border-[#3C4043] dark:text-[#9AA0A6]">
            No
          </span>
        </div>
      </div>
    </div>
  );
}

export function AndroidReviewsModal({
  appName,
  reviews,
  appIconUrl,
  onClose,
}: Props) {
  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center rounded-[26px] bg-black/40 p-2 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92%] w-full flex-col rounded-[12px] bg-white shadow-lg dark:bg-[#1F1F1F]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-start gap-2 p-2.5 pb-2 shadow-[0px_0px_10px_0px_#0000004D]">
          <GpAppIcon appIconUrl={appIconUrl} />
          <div className="min-w-0 flex-1 pt-0.5">
            <p className="truncate text-[10px] font-bold uppercase text-[#202124] dark:text-[#E8EAED]">
              {appName}
            </p>
            <p className="text-[8px] text-[#5F6368] dark:text-[#9AA0A6]">
              Rating and reviews
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="shrink-0 text-[#5F6368] hover:text-[#202124] dark:text-[#9AA0A6] dark:hover:text-[#E8EAED]"
          >
            <X className="size-3" />
          </button>
        </div>
        <div
          className={`min-h-0 flex-1 overflow-y-auto px-2.5 pb-2.5 pt-1 ${SCROLL_HIDE}`}
        >
          {reviews.map((review) => (
            <ReviewItem key={review.sort_order} review={review} />
          ))}
        </div>
      </div>
    </div>
  );
}
