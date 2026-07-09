import { cn } from "@/lib/utils";

function starFill(rating: number, starIndex: number): number {
  return Math.max(0, Math.min(1, rating - (starIndex - 1)));
}

function FractionalStar({
  fill,
  starClassName,
  filledClassName,
  emptyClassName,
}: {
  fill: number;
  starClassName?: string;
  filledClassName: string;
  emptyClassName: string;
}) {
  if (fill >= 1) {
    return <span className={cn(starClassName, filledClassName)}>★</span>;
  }

  if (fill <= 0) {
    return <span className={cn(starClassName, emptyClassName)}>★</span>;
  }

  return (
    <span className={cn("relative inline-block", starClassName)}>
      <span className={emptyClassName}>★</span>
      <span
        className={cn(
          "absolute left-0 top-0 overflow-hidden whitespace-nowrap",
          filledClassName,
        )}
        style={{ width: `${fill * 100}%` }}
        aria-hidden
      >
        ★
      </span>
    </span>
  );
}

export function FractionalStars({
  rating,
  className,
  starClassName,
  filledClassName,
  emptyClassName,
}: {
  rating: number;
  className?: string;
  starClassName?: string;
  filledClassName: string;
  emptyClassName: string;
}) {
  const clamped = Math.max(0, Math.min(5, rating));

  return (
    <div className={cn("flex gap-px leading-none", className)}>
      {[1, 2, 3, 4, 5].map((star) => (
        <FractionalStar
          key={star}
          fill={starFill(clamped, star)}
          starClassName={starClassName}
          filledClassName={filledClassName}
          emptyClassName={emptyClassName}
        />
      ))}
    </div>
  );
}
