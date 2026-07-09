import { cn } from "@/shared/lib/utils";

import type { DomainStatus } from "@/entities/domain/model/types";

const STATUS_META: Record<DomainStatus, { label: string; className: string }> = {
  new: {
    label: "New",
    className: "bg-[#00FF264D] text-foreground",
  },
  filtering: {
    label: "Filtering",
    className: "bg-[#009DFF4D] text-foreground",
  },
  monitoring: {
    label: "Monitoring",
    className: "bg-[#0004FF4D] text-foreground",
  },
  redemption_period: {
    label: "Redemption Period",
    className: "bg-[#FF8C004D] text-foreground",
  },
  pending_delete: {
    label: "Pending Delete",
    className: "bg-[#FF000459] text-foreground",
  },
  free: {
    label: "No match",
    className: "bg-[#00C8534D] text-foreground",
  },
  server_hold: {
    label: "Server Hold",
    className: "bg-[#FF57224D] text-foreground",
  },
  candidate: {
    label: "Candidate",
    className: "bg-[#9B59B64D] text-foreground",
  },
  purchased: {
    label: "Purchased",
    className: "bg-[#FFD84D] text-foreground",
  },
  blacklist: {
    label: "Blacklist",
    className: "bg-[#0000004D] text-foreground",
  },
};

function normalize(v: unknown): string {
  return typeof v === "string" ? v.trim().toLowerCase() : "";
}

function isDomainStatus(v: string): v is DomainStatus {
  return v in STATUS_META;
}

export function StatusPill({ value, className }: { value?: unknown; className?: string }) {
  const raw = normalize(value);

  if (!raw || !isDomainStatus(raw)) {
    const label = typeof value === "string" && value.trim() ? value : "-";
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-lg px-4 py-2",
          "text-xs leading-none shadow-sm",
          "bg-muted text-foreground",
          className,
        )}
      >
        {label}
      </span>
    );
  }

  const meta = STATUS_META[raw];

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-lg px-4 py-2",
        "text-sm leading-none shadow-sm",
        meta.className,
        className,
      )}
      title={meta.label}
    >
      {meta.label}
    </span>
  );
}
