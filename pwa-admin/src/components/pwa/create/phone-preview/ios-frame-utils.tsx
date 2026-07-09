import type { ReviewDraft } from "@/store/use-pwa-create-store";
import { cn } from "@/lib/utils";
import { FractionalStars } from "./fractional-stars";

export const IOS_GRAY = "#8E8E93";
export const IOS_BLUE = "#007AFF";
export const IOS_BLUE_DARK = "#0A84FF";
export const IOS_CARD = "#F2F2F7";
export const IOS_DIVIDER = "#E5E5E5";
export const IOS_DIVIDER_DARK = "#38383A";

export function Stars({
  rating,
  className,
  starClassName,
  filledClassName = "text-[#919096]",
}: {
  rating: number;
  className?: string;
  starClassName?: string;
  filledClassName?: string;
}) {
  return (
    <FractionalStars
      rating={rating}
      className={className}
      starClassName={cn("text-[7px]", starClassName)}
      filledClassName={filledClassName}
      emptyClassName="text-[#E5E5E5] dark:text-[#3A3A3C]"
    />
  );
}

export function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-1">
      <h3 className="text-[11px] font-semibold leading-tight text-[#0A0A0A] dark:text-white">
        {title}
      </h3>
      <span className="shrink-0 text-[14px] leading-none text-[#909093] mb-0.5">
        ›
      </span>
    </div>
  );
}

export function ReviewCard({ review }: { review: ReviewDraft }) {
  return (
    <div className="w-[160px] shrink-0 rounded-[10px] p-2 shadow-[0px_0px_9px_0px_#A6A6A640] dark:shadow-none dark:bg-[#1C1C1E]">
      <p className="truncate text-[9px] font-semibold text-[#0A0A0A] dark:text-white">
        {review.title || "Review"}
      </p>
      <div className="mt-0.5 flex items-center gap-1">
        <Stars
          rating={review.rating}
          filledClassName="text-[#0A0A0A] dark:text-white"
        />
        <span className="text-[6px] text-[#878787]">{review.review_date}</span>
      </div>
      {review.author_name ? (
        <p className="mt-0.5 truncate text-[6px] text-[#878787]">
          {review.author_name}
        </p>
      ) : null}
      <p className="mt-1 line-clamp-4 text-[7px] leading-[1.35] text-[#878787] dark:text-[#8E8E93]">
        {review.text}
      </p>
    </div>
  );
}
