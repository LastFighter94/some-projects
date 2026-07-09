import { formatDailyLimit, prettyFilterName } from "@/widgets/filter-limits-table/lib/format";
import type { ChangeRequest } from "@/entities/change-requests";

export function formatResourceLabel(req: ChangeRequest): string {
  if (req.resource_type === "filter_limit") {
    return `Filter limit · ${prettyFilterName(req.resource_key)}`;
  }
  return `${req.resource_type} · ${req.resource_key}`;
}

function readNumber(payload: Record<string, unknown>, key: string): number | null {
  const v = payload?.[key];
  return typeof v === "number" ? v : null;
}

export type DiffPart = { before: string; after: string };

export function formatChangeDiff(req: ChangeRequest): DiffPart | null {
  if (req.resource_type === "filter_limit") {
    const before = readNumber(req.current_snapshot, "daily_limit");
    const after = readNumber(req.payload, "daily_limit");
    return {
      before: before === null ? "—" : formatDailyLimit(before),
      after: after === null ? "—" : formatDailyLimit(after),
    };
  }
  return null;
}
