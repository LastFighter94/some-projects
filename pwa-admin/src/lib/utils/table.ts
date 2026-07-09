import type { TableRowType } from "@/components/ui/table/types.ts";
import { TableSortOrder } from "@/lib/types/tables.ts";
import { dateUtils } from "@/lib/utils/date.ts";

/** Следующее направление сортировки при клике на заголовок колонки. */
export function getNextSortOrder(
  activeKey: string | undefined,
  clickedKey: string,
  currentOrder: TableSortOrder | undefined,
): TableSortOrder {
  if (activeKey !== clickedKey) return TableSortOrder.ASC;
  return currentOrder === TableSortOrder.ASC
    ? TableSortOrder.DESC
    : TableSortOrder.ASC;
}

export const tableUtils = {
  /**
   * Возвращает значение ячейки, подготовленное для сортировки.
   *
   * - Дата преобразуется в timestamp
   * - Проценты ("25%") преобразуются в число 25.
   * - Числовые строки ("123") преобразуются в число.
   * - Все остальные значения остаются строками.
   */
  getSortValue: function (
    row: TableRowType,
    colIndex: number,
  ): number | string {
    const cell = row.cells[colIndex] ?? "";

    if (typeof cell === "string" && cell.endsWith("%")) {
      return Number.parseFloat(cell);
    }

    if (typeof cell === "string") {
      const dateTimestamp = dateUtils.parseRuDate(cell);

      if (dateTimestamp !== null) {
        return dateTimestamp;
      }
    }

    const num = Number(cell);

    return Number.isNaN(num) ? cell : num;
  },

  /** Сортируем ряды таблицы по одному из полей */
  sortByField: function <T>(
    items: T[],
    getValue: (item: T) => string | number,
    order: TableSortOrder = TableSortOrder.ASC,
  ): T[] {
    return [...items].sort((a, b) => {
      const left = getValue(a);
      const right = getValue(b);

      let result: number;

      if (typeof left === "number" && typeof right === "number") {
        result = left - right;
      } else {
        result = String(left).localeCompare(String(right), "ru");
      }

      return order === "asc" ? result : -result;
    });
  },
};
