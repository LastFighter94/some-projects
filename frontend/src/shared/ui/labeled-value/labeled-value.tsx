import * as React from "react";
import { Copy, ExternalLink } from "lucide-react";

import { cn } from "@/shared/lib/utils";
import { copyToClipboard } from "@/shared/lib/copy-to-clipboard";

type Props = {
  label: React.ReactNode;
  value?: React.ReactNode;
  hint?: React.ReactNode;
  leftSlot?: React.ReactNode;
  copyable?: boolean;
  copyValue?: string;
  href?: string;
  className?: string;
  valueClassName?: string;
  title?: string;
  emptyPlaceholder?: React.ReactNode;
};

function isEmpty(value: React.ReactNode): boolean {
  if (value == null) return true;
  if (typeof value === "string") return value.trim() === "" || value === "-" || value === "—";
  return false;
}

export function LabeledValue({
  label,
  value,
  hint,
  leftSlot,
  copyable,
  copyValue,
  href,
  className,
  valueClassName,
  title,
  emptyPlaceholder = "—",
}: Props) {
  const empty = isEmpty(value);
  const display = empty ? emptyPlaceholder : value;

  const copyText =
    copyValue ??
    (typeof value === "string" ? value : typeof value === "number" ? String(value) : "");
  const canCopy = Boolean(copyable && !empty && copyText);

  return (
    <div className={cn("flex min-w-0 flex-col gap-1", className)}>
      <dt className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="flex min-w-0 items-center gap-2">
        {leftSlot ? <span className="shrink-0">{leftSlot}</span> : null}

        {href && !empty ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "min-w-0 truncate text-sm text-primary underline-offset-2 hover:underline",
              valueClassName,
            )}
            title={title ?? (typeof value === "string" ? value : undefined)}
          >
            {display}
          </a>
        ) : (
          <span
            className={cn(
              "min-w-0 truncate text-sm",
              empty ? "text-muted-foreground" : "text-foreground",
              valueClassName,
            )}
            title={title ?? (typeof value === "string" ? value : undefined)}
          >
            {display}
          </span>
        )}

        {href && !empty ? (
          <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
        ) : null}

        {canCopy ? (
          <button
            type="button"
            onClick={() => void copyToClipboard(copyText)}
            className="shrink-0 rounded p-0.5 text-muted-foreground opacity-0 transition hover:bg-accent hover:text-foreground focus:opacity-100 focus-visible:ring-2 focus-visible:ring-ring/50 group-hover:opacity-100"
            aria-label="Copy value"
          >
            <Copy className="size-3.5" />
          </button>
        ) : null}

        {hint && !empty ? (
          <span className="ml-auto shrink-0 text-xs text-muted-foreground">{hint}</span>
        ) : null}
      </dd>
    </div>
  );
}
