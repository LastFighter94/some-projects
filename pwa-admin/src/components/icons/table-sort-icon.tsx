import type { TableSortOrder } from "@/lib/types/tables.ts";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";

/** Иконка для сортировки колонок в таблице.
 *  Динамически меняется в зависимости от выбранного типа сортировки */
export function TableSortIcon({
  colIndex,
  sortCol,
  order,
}: {
  colIndex: number;
  sortCol: number | null; // Номер отсортированной колонки
  order: TableSortOrder;
}) {
  if (sortCol !== colIndex) {
    return <ChevronsUpDown className="size-3.5 opacity-50" />;
  }

  return order === "asc" ? (
    <ArrowUp className="size-3.5" />
  ) : (
    <ArrowDown className="size-3.5" />
  );
}
