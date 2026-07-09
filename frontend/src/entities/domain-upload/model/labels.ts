import type {
  UploadFileStatus,
  UploadFileType,
  UploadItemStatus,
  UploadProcessingMode,
  UploadStatus,
} from "./types";

/** Цветовой тон бейджа. Совпадает с тонами в entities/check-error. */
export type UploadTone = "green" | "amber" | "red" | "slate" | "blue";

export const UPLOAD_STATUS_LABEL: Record<UploadStatus, string> = {
  processing: "Processing",
  completed: "Completed",
  failed: "Failed",
};

export const UPLOAD_STATUS_TONE: Record<UploadStatus, UploadTone> = {
  processing: "amber",
  completed: "green",
  failed: "red",
};

export const UPLOAD_STATUS_OPTIONS: { value: UploadStatus; label: string }[] = (
  Object.keys(UPLOAD_STATUS_LABEL) as UploadStatus[]
).map((value) => ({ value, label: UPLOAD_STATUS_LABEL[value] }));

export const UPLOAD_FILE_STATUS_LABEL: Record<UploadFileStatus, string> = {
  pending: "Pending",
  processing: "Processing",
  completed: "Completed",
  failed: "Failed",
};

export const UPLOAD_FILE_STATUS_TONE: Record<UploadFileStatus, UploadTone> = {
  pending: "slate",
  processing: "amber",
  completed: "green",
  failed: "red",
};

export const UPLOAD_FILE_TYPE_LABEL: Record<UploadFileType, string> = {
  batch: "Batch",
  linked_domains: "Linked domains",
};

export const UPLOAD_ITEM_STATUS_LABEL: Record<UploadItemStatus, string> = {
  new: "New",
  updated: "Updated",
  duplicate_no_changes: "Unchanged",
  error: "Error",
};

export const UPLOAD_ITEM_STATUS_TONE: Record<UploadItemStatus, UploadTone> = {
  new: "green",
  updated: "blue",
  duplicate_no_changes: "slate",
  error: "red",
};

export const UPLOAD_ITEM_STATUS_OPTIONS: { value: UploadItemStatus; label: string }[] = (
  Object.keys(UPLOAD_ITEM_STATUS_LABEL) as UploadItemStatus[]
).map((value) => ({ value, label: UPLOAD_ITEM_STATUS_LABEL[value] }));

export const UPLOAD_MODE_LABEL: Record<UploadProcessingMode, string> = {
  sync: "Sync",
  async: "Async",
};

/** Tailwind-классы для бейджа по тону. Совмещены со стилем ErrorTypeBadge. */
export const UPLOAD_TONE_CLASS: Record<UploadTone, string> = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  amber: "bg-amber-50 text-amber-800 ring-amber-700/15",
  red: "bg-red-50 text-red-700 ring-red-600/15",
  slate: "bg-slate-100 text-slate-700 ring-slate-500/20",
  blue: "bg-sky-50 text-sky-700 ring-sky-600/15",
};

export function fmtUploadDuration(
  startedAt: string | null | undefined,
  finishedAt: string | null | undefined,
): string {
  if (!startedAt || !finishedAt) return "—";
  const start = Date.parse(startedAt);
  const end = Date.parse(finishedAt);
  if (!Number.isFinite(start) || !Number.isFinite(end)) return "—";
  const diff = Math.max(0, end - start);
  if (diff < 1000) return "<1s";
  if (diff < 60_000) return `${Math.round(diff / 1000)}s`;
  const mins = Math.floor(diff / 60_000);
  const secs = Math.round((diff % 60_000) / 1000);
  if (mins < 60) return secs ? `${mins}m ${secs}s` : `${mins}m`;
  const hours = Math.floor(mins / 60);
  const restMins = mins % 60;
  return restMins ? `${hours}h ${restMins}m` : `${hours}h`;
}
