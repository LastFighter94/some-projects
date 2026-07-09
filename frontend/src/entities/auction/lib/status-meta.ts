import type { AuctionMatchStatus, AuctionRunStatus, AuctionSourceLastStatus } from "../model/types";

export type AuctionBadgeMeta = {
  label: string;
  className: string;
};

const BADGE_BASE =
  "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium capitalize";

export function auctionMatchStatusMeta(status: AuctionMatchStatus): AuctionBadgeMeta {
  const map: Record<AuctionMatchStatus, AuctionBadgeMeta> = {
    active: {
      label: "Active",
      className: `${BADGE_BASE} bg-emerald-500/15 text-emerald-800 border-emerald-500/30 dark:text-emerald-300`,
    },
    ended: {
      label: "Ended",
      className: `${BADGE_BASE} bg-neutral-500/15 text-muted-foreground border-neutral-500/25`,
    },
    sold: {
      label: "Sold",
      className: `${BADGE_BASE} bg-sky-500/15 text-sky-900 border-sky-500/30 dark:text-sky-300`,
    },
    cancelled: {
      label: "Cancelled",
      className: `${BADGE_BASE} bg-amber-500/15 text-amber-900 border-amber-500/30 dark:text-amber-200`,
    },
    outdated: {
      label: "Outdated",
      className: `${BADGE_BASE} bg-neutral-500/15 text-muted-foreground border-neutral-500/25`,
    },
    unknown: {
      label: "Unknown",
      className: `${BADGE_BASE} bg-neutral-500/15 text-muted-foreground border-neutral-500/25`,
    },
  };
  return map[status] ?? map.unknown;
}

export function auctionRunStatusMeta(status: AuctionRunStatus): AuctionBadgeMeta {
  const map: Record<AuctionRunStatus, AuctionBadgeMeta> = {
    running: {
      label: "Running",
      className: `${BADGE_BASE} bg-amber-500/15 text-amber-900 border-amber-500/30 dark:text-amber-200`,
    },
    success: {
      label: "Success",
      className: `${BADGE_BASE} bg-emerald-500/15 text-emerald-800 border-emerald-500/30 dark:text-emerald-300`,
    },
    partial_success: {
      label: "Partial",
      className: `${BADGE_BASE} bg-amber-500/15 text-amber-900 border-amber-500/30 dark:text-amber-200`,
    },
    error: {
      label: "Error",
      className: `${BADGE_BASE} bg-red-500/15 text-red-900 border-red-500/35 dark:text-red-300`,
    },
  };
  return map[status] ?? map.running;
}

export function auctionSourceLastStatusMeta(
  status: AuctionSourceLastStatus,
  opts?: { lastError?: string | null },
): AuctionBadgeMeta & { title?: string } {
  const err = opts?.lastError?.trim();

  const base: Record<AuctionSourceLastStatus, AuctionBadgeMeta & { title?: string }> = {
    success: {
      label: "Success",
      className: `${BADGE_BASE} bg-emerald-500/15 text-emerald-800 border-emerald-500/30 dark:text-emerald-300`,
    },
    partial_success: {
      label: "Partial",
      title: "Some items failed, see runs log",
      className: `${BADGE_BASE} bg-amber-500/15 text-amber-900 border-amber-500/30 dark:text-amber-200`,
    },
    error: {
      label: "Error",
      title: err || "See runs log",
      className: `${BADGE_BASE} bg-red-500/15 text-red-900 border-red-500/35 dark:text-red-300`,
    },
    disabled: {
      label: "Disabled",
      className: `${BADGE_BASE} bg-muted text-muted-foreground border-border`,
    },
    never_run: {
      label: "Not yet run",
      className: `${BADGE_BASE} bg-muted text-muted-foreground border-border`,
    },
  };

  return base[status] ?? base.never_run;
}
