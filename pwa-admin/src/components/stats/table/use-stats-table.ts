"use client";

import { StatsGroupValue } from "@/api/stats/constants.ts";
import { getStatsTableModel } from "@/api/stats/index.ts";
import { EMPTY_STATS_TABLE_MODEL } from "@/api/stats/models/stats-table.model.ts";
import type { StatsTableModel } from "@/api/stats/models/stats-table.model.ts";
import type {
  StatsBreakdownParams,
  StatsChartParams,
} from "@/api/stats/types.ts";
import { STATS_TABLE_COLS, STATS_TABLE_GROUPED_COLS } from "./constants.ts";
import type { TableRowType } from "@/components/ui/table/types.ts";
import { TableSortOrder } from "@/lib/types/tables.ts";
import { tableUtils } from "@/lib/utils/table.ts";
import apiUtils from "@/lib/api/utils.ts";
import { useCallback, useEffect, useMemo, useState } from "react";

interface UseStatsTableProps {
  /** Ряды для таблицы без группировки */
  rows?: TableRowType[];

  /** Параметры которыми был отфильтрован график */
  filterParams?: StatsChartParams;

  hasFilters?: boolean;
  isLoading?: boolean;
  error?: string | null;
}

/** Таблица для графика с возможность группировки */
export function useStatsTable(props: UseStatsTableProps) {
  const {
    rows: chartRows = [],
    filterParams = {},
    isLoading: chartIsLoading = false,
    error: chartError,
  } = props;

  /** Данные для построения таблицы */
  const [tableModel, setTableModel] = useState<StatsTableModel>(
    EMPTY_STATS_TABLE_MODEL,
  );

  const [tableIsLoading, setTableIsLoading] = useState<boolean>(false);
  const [tableError, setTableError] = useState<string | null>(null);

  const [sortCol, setSortCol] = useState<number | null>(null);
  const [sortOrder, setSortOrder] = useState<TableSortOrder>(
    TableSortOrder.ASC,
  );
  const [groupBy, setGroupBy] = useState<StatsGroupValue | null>(null);

  const cols: string[] = groupBy ? STATS_TABLE_GROUPED_COLS : STATS_TABLE_COLS;
  const activeLoading: boolean = groupBy ? tableIsLoading : chartIsLoading;
  const activeError: string | null | undefined = groupBy
    ? tableError
    : chartError;

  /** Если группировка включена - показываем данные из таблицы с группировкой
   * Если выключена - данные из графика */
  const rows = useMemo<TableRowType[]>(() => {
    const selectedRows: TableRowType[] = groupBy ? tableModel.rows : chartRows;

    if (sortCol === null) return selectedRows;

    return tableUtils.sortByField(
      selectedRows,
      (row) => tableUtils.getSortValue(row, sortCol),
      sortOrder,
    );
  }, [chartRows, tableModel.rows, groupBy, sortCol, sortOrder]);

  const resetSort = useCallback(() => {
    setSortCol(null);
    setSortOrder(TableSortOrder.ASC);
  }, []);

  /** Сперва ASC, потом DESC, потом сбрасываем */
  const handleSort = (colIndex: number) => {
    if (sortCol === null || sortCol !== colIndex) {
      setSortCol(colIndex);
      setSortOrder(TableSortOrder.ASC);
      return;
    }

    if (sortOrder === TableSortOrder.ASC) {
      setSortOrder(TableSortOrder.DESC);
      return;
    }

    resetSort();
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    resetSort();
  }, [filterParams, groupBy, resetSort]);

  /** Получаем отгрупированные данные для таблицы, если нужно */
  useEffect(() => {
    const controller = new AbortController();

    if (groupBy !== null) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { interval: _interval, ...restFilterParams } = filterParams;
      const params: StatsBreakdownParams = {
        ...restFilterParams,
        group_by: groupBy,
      };

      void apiUtils.call(
        async () => {
          const responseTableModel = await getStatsTableModel(
            params,
            controller.signal,
          );
          if (!controller.signal.aborted) setTableModel(responseTableModel);
        },
        {
          errorText: `Не удалось загрузить таблицу`,
          setIsLoading: setTableIsLoading,
          setError: setTableError,
        },
      );
    }

    return () => controller.abort();
  }, [filterParams, groupBy]);

  return {
    rows,
    cols,
    groupBy,
    setGroupBy,
    handleSort,
    sortCol,
    sortOrder,
    isLoading: activeLoading,
    error: activeError,
  };
}
