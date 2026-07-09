import type { ReactNode } from "react";

/**
 * Описание одной колонки таблицы.
 *
 * @template TRow — тип строки данных (например, `Pwa`, `Campaign`)
 *
 * @example
 * const col: ColumnDef<Pwa> = {
 *   key: "name",
 *   header: "Название",
 *   sortable: true,
 *   cell: (row) => <Link to={...}>{row.name}</Link>,
 * };
 */
export type ColumnDef<TRow> = {
  /** Уникальный идентификатор колонки; передаётся в `onSortChange` при клике на заголовок. */
  key: string;
  /** Текст заголовка колонки. */
  header: string;
  /** Если `true` — заголовок кликабелен и показывает иконку сортировки. Требует `onSortChange` на таблице. */
  sortable?: boolean;
  /** Рендер ячейки. Получает строку данных, возвращает ReactNode. */
  cell: (row: TRow) => ReactNode;
  /** CSS-класс для ячеек `<td>` этой колонки. */
  className?: string;
  /** CSS-класс для заголовка `<th>` этой колонки. */
  headerClassName?: string;
};

/** Направление сортировки (совпадает с `TableSortOrder` из `@/lib/types/tables`). */
export type { TableSortOrder as SortOrder } from "@/lib/types/tables";
