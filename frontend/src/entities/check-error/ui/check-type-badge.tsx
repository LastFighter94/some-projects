import { cn } from "@/shared/lib/utils";
import { CHECK_TYPE_ICON, CHECK_TYPE_LABEL } from "../model/labels";
import type { CheckType } from "../model/types";

type CheckTypeBadgeProps = {
  checkType: CheckType;
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
  className?: string;
};

export function CheckTypeBadge({
  checkType,
  size = "md",
  showIcon = true,
  className,
}: CheckTypeBadgeProps) {
  const label = CHECK_TYPE_LABEL[checkType] ?? checkType;
  const Icon = CHECK_TYPE_ICON[checkType];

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
        "inline-flex items-center border border-black/10 bg-white text-foreground/85 font-medium tracking-tight whitespace-nowrap leading-none",
        sizeClass,
        className,
      )}
      title={checkType}
    >
      {showIcon && Icon ? <Icon className={cn(iconSize, "text-foreground/55 shrink-0")} /> : null}
      {label}
    </span>
  );
}
