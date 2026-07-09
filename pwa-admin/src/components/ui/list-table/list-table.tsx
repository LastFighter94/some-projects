import type { ReactNode } from "react";
import type { ApiException } from "@/lib/api/types";
import { ArrowDown, ArrowUp, ChevronsUpDown, Loader2 } from "lucide-react";
import { getNextSortOrder } from "@/lib/utils/table";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { ListTablePagination } from "./list-table-pagination";
import { LIST_TABLE_VARIANT } from "./list-table-styles";
import { PlainSortIcon } from "./plain-sort-icon";
import type { ColumnDef, SortOrder } from "./types";

type Props<TRow> = {
  /** Описание колонок: заголовок, рендер ячейки, сортируемость. */
  columns: ColumnDef<TRow>[];
  /** Массив строк данных текущей страницы. */
  data: TRow[];
  /** Функция для получения уникального ключа строки (обычно `row.id`). */
  getRowKey: (row: TRow) => string | number;

  /** Показывает спиннер вместо строк. */
  loading?: boolean;
  /** Показывает сообщение об ошибке вместо строк. */
  error?: ApiException | null;

  /** Общее количество записей на сервере (для пагинации). */
  total: number;
  /** Текущая страница (1-based). */
  page: number;
  /** Количество строк на странице. */
  perPage: number;
  /** Вызывается при смене страницы. */
  onPageChange: (page: number) => void;
  /** Вызывается при смене количества строк на странице. */
  onPerPageChange?: (perPage: number) => void;

  /** Ключ колонки, по которой сейчас активна сортировка (значение `ColumnDef.key`). */
  sort?: string;
  /** Направление текущей сортировки. */
  order?: SortOrder;
  /**
   * Вызывается при клике на сортируемый заголовок.
   * Логика переключения: нет сортировки → asc → desc → asc.
   * Если не передан — сортировка отключена для всех колонок.
   */
  onSortChange?: (key: string, order: SortOrder) => void;

  /**
   * Слот над таблицей: поиск, фильтры, кнопки.
   * Передаётся как обычный ReactNode — компоненты Input, Select, Button и т.д.
   */
  toolbar?: ReactNode;
  /** Кастомный контент для пустого состояния. По умолчанию — «Нет данных». */
  emptyState?: ReactNode;
  /** `card` — обёртка с рамкой и тенью; `plain` — как таблица статистики на странице PWA. */
  variant?: "card" | "plain";
};

function SortIcon({
  columnKey,
  sort,
  order,
  plain,
}: {
  columnKey: string;
  sort?: string;
  order?: SortOrder;
  plain?: boolean;
}) {
  if (sort !== columnKey) {
    return (
      <ChevronsUpDown
        className={cn(
          "size-3",
          plain ? "opacity-50" : "text-muted-foreground/50 size-3.5",
        )}
      />
    );
  }
  return order === "asc" ? (
    <ArrowUp
      className={cn(
        "size-3",
        plain
          ? "text-[#0A0A0A] dark:text-[#F8FAFC]"
          : "text-foreground size-3.5",
      )}
    />
  ) : (
    <ArrowDown
      className={cn(
        "size-3",
        plain
          ? "text-[#0A0A0A] dark:text-[#F8FAFC]"
          : "text-foreground size-3.5",
      )}
    />
  );
}

/**
 * Универсальная таблица с серверной пагинацией, сортировкой и слотом под тулбар.
 *
 * Компонент presentational — не знает об API и сторах, только отображает данные.
 * Стейт (фильтры, страница, сортировка) живёт в сторе (см. `createListStore`).
 *
 * @template TRow — тип одной строки (например, `Pwa`, `Campaign`, `Domain`)
 *
 * @example
 * <ListTable
 *   columns={PWA_COLUMNS}
 *   data={store.items}
 *   getRowKey={(row) => row.id}
 *   loading={store.loading}
 *   error={store.error}
 *   total={store.total}
 *   page={store.page}
 *   perPage={store.perPage}
 *   sort={store.filters.sort}
 *   order={store.filters.order}
 *   onPageChange={(p) => { store.setPage(p); store.fetch(); }}
 *   onSortChange={(key, order) => { store.setFilters({ sort: key, order }); store.fetch(); }}
 *   toolbar={<><Input .../> <Select .../></>}
 * />
 */
export function ListTable<TRow>({
  columns,
  data,
  getRowKey,
  loading,
  error,
  total,
  page,
  perPage,
  onPageChange,
  onPerPageChange,
  sort,
  order,
  onSortChange,
  toolbar,
  emptyState,
  variant = "card",
}: Props<TRow>) {
  const styles = LIST_TABLE_VARIANT[variant];
  function handleSortClick(key: string) {
    if (!onSortChange) return;
    onSortChange(key, getNextSortOrder(sort, key, order));
  }

  const isEmpty = !loading && !error && data.length === 0;
  const colSpan = columns.length;

  return (
    <div className="flex flex-col gap-4">
      {toolbar && <div className="flex items-center gap-3">{toolbar}</div>}

      <div className="flex flex-col gap-3">
        <div className={styles.wrapper}>
          <Table>
            <TableHeader className={styles.header}>
              <TableRow className={styles.headerRow}>
                {columns.map((col) => (
                  <TableHead
                    key={col.key}
                    className={cn(
                      styles.head,
                      col.sortable && onSortChange && styles.headSortable,
                      col.headerClassName,
                    )}
                    onClick={
                      col.sortable && onSortChange
                        ? () => handleSortClick(col.key)
                        : undefined
                    }
                  >
                    <span className="inline-flex items-center gap-1">
                      {col.header}
                      {col.sortable &&
                        (variant === "plain" ? (
                          <PlainSortIcon
                            columnKey={col.key}
                            sort={sort}
                            order={order}
                          />
                        ) : (
                          <SortIcon
                            columnKey={col.key}
                            sort={sort}
                            order={order}
                            plain={false}
                          />
                        ))}
                    </span>
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>

            <TableBody>
              {loading ? (
                <TableRow className="hover:bg-transparent">
                  <TableCell
                    colSpan={colSpan}
                    className={cn(
                      "h-[320px] text-center align-middle",
                      styles.cell,
                    )}
                  >
                    <Loader2 className="mx-auto size-6 animate-spin text-muted-foreground" />
                  </TableCell>
                </TableRow>
              ) : error ? (
                <TableRow className="hover:bg-transparent">
                  <TableCell
                    colSpan={colSpan}
                    className={cn(
                      "h-[320px] text-center align-middle",
                      styles.cell,
                    )}
                  >
                    <p className="text-sm text-destructive">{error.message}</p>
                  </TableCell>
                </TableRow>
              ) : isEmpty ? (
                <TableRow className="hover:bg-transparent">
                  <TableCell
                    colSpan={colSpan}
                    className={cn("h-[320px] p-0 align-middle", styles.cell)}
                  >
                    <div className="flex h-full items-center justify-center py-12">
                      {emptyState ?? (
                        <span className={styles.emptyText}>Нет данных</span>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                data.map((row) => (
                  <TableRow key={getRowKey(row)} className={styles.bodyRow}>
                    {columns.map((col) => (
                      <TableCell
                        key={col.key}
                        className={cn(styles.cell, col.className)}
                      >
                        {col.cell(row)}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
          {variant === "card" ? (
            <ListTablePagination
              page={page}
              perPage={perPage}
              total={total}
              onPageChange={onPageChange}
              onPerPageChange={onPerPageChange}
              variant={variant}
              className={styles.pagination}
            />
          ) : null}
        </div>

        {variant === "plain" ? (
          <ListTablePagination
            page={page}
            perPage={perPage}
            total={total}
            onPageChange={onPageChange}
            onPerPageChange={onPerPageChange}
            variant={variant}
            className={styles.pagination}
          />
        ) : null}
      </div>
    </div>
  );
}
