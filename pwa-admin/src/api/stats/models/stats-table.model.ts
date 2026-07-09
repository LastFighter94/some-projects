import { StatsGroupValue } from "@/api/stats/constants.ts";
import type { TableRowType } from "@/components/ui/table/types.ts";
import { numberUtils } from "@/lib/utils/number.ts";
import type { StatsBreakdownResponse, StatsBreakdownRow } from "../types.ts";

export const EMPTY_STATS_TABLE: StatsBreakdownResponse = {
  group_by: StatsGroupValue.DOMAIN,
  rows: [],
};

function buildRows(
  rows: StatsBreakdownRow[] | null | undefined,
): TableRowType[] {
  const safeRows: StatsBreakdownRow[] = Array.isArray(rows) ? rows : [];
  return [...safeRows].map((row) => {
    const name = row.name;
    const installs = row.installs;
    const unique = row.unique_visitors;
    const opens = row.opens;
    const pushSubs = row.push_subscriptions;

    return {
      id: crypto.randomUUID(), // Не идентифицируем по имени, т.к. у PWA они могут быть одинаковые
      cells: [
        name,
        row.clicks,
        unique,
        installs,
        opens,
        pushSubs,
        row.registrations,
        row.deposits,
        numberUtils.formatCrPercent(installs, unique),
        numberUtils.formatCrPercent(pushSubs, unique),
        numberUtils.formatCrPercent(pushSubs, installs),
      ],
    };
  });
}

export function createStatsTableModel(data: StatsBreakdownResponse) {
  return {
    rows: buildRows(data.rows),
  };
}

export type StatsTableModel = ReturnType<typeof createStatsTableModel>;

export const EMPTY_STATS_TABLE_MODEL = createStatsTableModel(EMPTY_STATS_TABLE);
