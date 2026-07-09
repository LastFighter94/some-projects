import { cn } from "@/shared/lib/utils";

import {
  UPLOAD_ITEM_STATUS_LABEL,
  UPLOAD_ITEM_STATUS_TONE,
  UPLOAD_TONE_CLASS,
} from "../model/labels";
import type { UploadItemStatus } from "../model/types";

type Props = {
  status: UploadItemStatus;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZE_CLASS: Record<NonNullable<Props["size"]>, string> = {
  sm: "h-5 px-1.5 text-[11px] gap-1 rounded",
  md: "h-[22px] px-2 text-[11.5px] gap-1.25 rounded-md",
  lg: "h-7 px-2.5 text-xs gap-1.5 rounded-md",
};

export function UploadItemStatusBadge({ status, size = "md", className }: Props) {
  const tone = UPLOAD_ITEM_STATUS_TONE[status] ?? "slate";
  const label = UPLOAD_ITEM_STATUS_LABEL[status] ?? status;
  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold tracking-tight ring-1 ring-inset whitespace-nowrap leading-none",
        SIZE_CLASS[size],
        UPLOAD_TONE_CLASS[tone],
        className,
      )}
      title={status}
    >
      {label}
    </span>
  );
}
