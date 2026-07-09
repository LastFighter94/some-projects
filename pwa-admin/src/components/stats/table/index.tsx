"use client";

import { StatsGroupValue } from "@/api/stats/constants.ts";
import type { StatsChartParams } from "@/api/stats/types.ts";
import { TableSortIcon } from "@/components/icons/table-sort-icon.tsx";
import { TableStateView } from "@/components/shared/table-state-view";
import { useStatsTable } from "@/components/stats/table/use-stats-table.ts";
import { CheckboxSelect } from "@/components/ui/checkbox.tsx";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import type { TableRowType } from "@/components/ui/table/types.ts";
import { STATS_TABLE_GROUP_OPTIONS } from "./constants.ts";

interface StatsTableProps {
  /** Ряды для таблицы без группировки */
  rows?: TableRowType[];

  /** Параметры которыми был отфильтрован график */
  filterParams?: StatsChartParams;

  hasFilters?: boolean;
  isLoading?: boolean;
  error?: string | null;
}

/** Таблица для графика страницы "Статистика" */
export function StatsTable(props: StatsTableProps) {
  const { hasFilters } = props;
  const {
    rows,
    cols,
    groupBy,
    setGroupBy,
    handleSort,
    sortCol,
    sortOrder,
    isLoading,
    error,
  } = useStatsTable(props);

  return (
    <div>
      <div className="h-11 px-6 flex items-center border-t border-table-border">
        <CheckboxSelect<StatsGroupValue>
          label="Группировать по:"
          value={groupBy}
          onChange={setGroupBy}
          options={STATS_TABLE_GROUP_OPTIONS}
        />
      </div>
      <div className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-sidebar-border hover:bg-transparent dark:border-muted">
              {cols.map((c, colIndex) => (
                <TableHead
                  key={c}
                  className="px-3 py-3.5 text-xs font-medium tracking-normal normal-case text-foreground dark:text-1"
                >
                  <button
                    type="button"
                    onClick={() => handleSort(colIndex)}
                    className="inline-flex cursor-pointer items-center gap-1 transition-opacity hover:opacity-80"
                  >
                    {c}
                    <TableSortIcon
                      colIndex={colIndex}
                      sortCol={sortCol}
                      order={sortOrder}
                    />
                  </button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableStateView
              cols={cols}
              rows={rows}
              isLoading={isLoading}
              error={error ? "Не удалось загрузить таблицу" : ""}
              withHint={hasFilters}
            />
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
