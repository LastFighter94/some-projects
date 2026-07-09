import { Pause } from "lucide-react";
import { cn } from "@/lib/utils";

const RING_RADIUS = 9;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

type PreviewInstallSpinnerProps = {
  onPause: () => void;
  variant: "ios" | "android";
  className?: string;
  /** false — только визуал, клик обрабатывает родительская кнопка */
  interactive?: boolean;
};

export function PreviewInstallSpinner({
  onPause,
  variant,
  className,
  interactive = true,
}: PreviewInstallSpinnerProps) {
  const colorClass = variant === "ios" ? "text-[#007AFF]" : "text-[#01875F]";

  const content = (
    <>
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r={RING_RADIUS}
          fill="none"
          stroke="currentColor"
          strokeOpacity={0.25}
          strokeWidth="2.5"
        />
        <circle
          cx="12"
          cy="12"
          r={RING_RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          className="preview-install-ring-progress-once"
          transform="rotate(-90 12 12)"
        />
      </svg>
      <Pause
        className="pointer-events-none relative z-10 size-[42%] fill-current"
        aria-hidden="true"
      />
    </>
  );

  const rootClass = cn(
    "relative flex size-full min-h-0 cursor-pointer items-center justify-center border-0 bg-transparent p-0 shadow-none outline-none",
    colorClass,
    className,
  );

  if (!interactive) {
    return (
      <span className={cn(rootClass, "cursor-[inherit]")} aria-hidden="true">
        {content}
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onPause();
      }}
      className={rootClass}
      aria-label="Приостановить установку"
    >
      {content}
    </button>
  );
}
