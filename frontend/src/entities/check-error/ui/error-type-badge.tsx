import { cn } from "@/shared/lib/utils";
import {
  ERROR_TYPE_ICON,
  ERROR_TYPE_LABEL,
  ERROR_TYPE_TONE,
  type ErrorTypeTone,
} from "../model/labels";
import type { ErrorType } from "../model/types";

const TONE_CLASS: Record<ErrorTypeTone, string> = {
  red: "bg-red-50 text-red-700 ring-red-600/15",
  orange: "bg-orange-50 text-orange-700 ring-orange-600/15",
  amber: "bg-amber-50 text-amber-800 ring-amber-700/15",
  violet: "bg-violet-50 text-violet-700 ring-violet-600/15",
  slate: "bg-slate-100 text-slate-700 ring-slate-500/20",
};

const TONE_ICON_CLASS: Record<ErrorTypeTone, string> = {
  red: "text-red-600/85",
  orange: "text-orange-600/85",
  amber: "text-amber-700/85",
  violet: "text-violet-600/85",
  slate: "text-slate-500",
};

type ErrorTypeBadgeProps = {
  errorType: ErrorType;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  className?: string;
};

export function ErrorTypeBadge({
  errorType,
  size = "md",
  showIcon = true,
  className,
}: ErrorTypeBadgeProps) {
  const tone = ERROR_TYPE_TONE[errorType] ?? "slate";
  const label = ERROR_TYPE_LABEL[errorType] ?? errorType;
  const Icon = ERROR_TYPE_ICON[errorType];

  const sizeClass =
    size === "sm"
      ? "h-5 px-1.5 text-[11px] gap-1 rounded"
      : size === "lg"
        ? "h-7 px-2.5 text-xs gap-1.5 rounded-md"
        : "h-[22px] px-2 text-[11.5px] gap-1.25 rounded-md";

  const iconSize = size === "lg" ? "h-3.5 w-3.5" : "h-3 w-3";

  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold tracking-tight ring-1 ring-inset whitespace-nowrap leading-none",
        sizeClass,
        TONE_CLASS[tone],
        className,
      )}
      title={errorType}
    >
      {showIcon && Icon ? (
        <Icon className={cn(iconSize, TONE_ICON_CLASS[tone], "shrink-0")} />
      ) : null}
      {label}
    </span>
  );
}
