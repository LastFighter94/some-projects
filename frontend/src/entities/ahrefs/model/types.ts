import type { ApiEnvelope } from "@/shared/api";

export type AhrefsMetricKey = "dr" | "organic_keywords" | "best_pages" | "anchors" | "backlinks";

export const AHREFS_METRIC_KEYS: readonly AhrefsMetricKey[] = [
  "dr",
  "organic_keywords",
  "best_pages",
  "anchors",
  "backlinks",
] as const;

export const AHREFS_METRIC_LABELS: Record<AhrefsMetricKey, string> = {
  dr: "DR",
  organic_keywords: "Organic keywords",
  best_pages: "Best pages by links",
  anchors: "Anchors",
  backlinks: "Backlinks",
};

export type AhrefsFetchBodyDto = {
  domain_ids: number[];
  metrics: AhrefsMetricKey[];
};

export type AhrefsFetchResultDto = {
  accepted: number;
  skipped: number;
  skipped_ids?: number[];
};

export type AhrefsFetchResponseDto = ApiEnvelope<AhrefsFetchResultDto>;
