import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { KeyValueCard } from "@/components/ui/key-value-card";
import {
  createPushColumns,
  getPushCampaignItems,
} from "@/components/push/push-columns";
import { PLAIN_TABLE_STYLES } from "@/components/ui/list-table/list-table-styles";
import { PlainSortIcon } from "@/components/ui/list-table/plain-sort-icon";
import { TableLoadingState } from "@/components/ui/list-table/table-loading-state";
import { TableStatePanel } from "@/components/ui/list-table/table-state-panel";
import { getNextSortOrder } from "@/lib/utils/table";
import type { Campaign } from "@/api/campaigns";
import type { ApiException } from "@/lib/api/types";
import type { SortOrder } from "@/components/ui/list-table";

/** Колонки таблицы: `createPushColumns` чистая, без параметров — кэш на уровне модуля. */
const COLUMNS = createPushColumns();
const styles = PLAIN_TABLE_STYLES;

type Props = {
  rows: Campaign[];
  loading?: boolean;
  error?: ApiException | null;
  sort?: string;
  order?: SortOrder;
  onSortChange?: (key: string, order: SortOrder) => void;
  emptyState?: ReactNode;
};

export function PushCampaignTable({
  rows,
  loading,
  error,
  sort,
  order,
  onSortChange,
  emptyState,
}: Props) {
  function handleSortClick(key: string) {
    if (!onSortChange) return;
    onSortChange(key, getNextSortOrder(sort, key, order));
  }

  if (loading) {
    return <TableLoadingState />;
  }

  if (error) {
    return (
      <TableStatePanel className="h-[320px] px-4">
        <p className="text-sm text-destructive">{error.message}</p>
      </TableStatePanel>
    );
  }

  const isEmpty = rows.length === 0;
  const emptyContent = emptyState ?? (
    <span className="text-sm text-muted-foreground">Нет данных</span>
  );

  return (
    <>
      <div
        className={cn(
          "hidden min-w-0 w-full overflow-x-auto md:block",
          styles.wrapper,
        )}
      >
        <Table className="w-full">
          <TableHeader className={styles.header}>
            <TableRow className={styles.headerRow}>
              {COLUMNS.map((col) => (
                <TableHead
                  key={col.key}
                  className={cn(
                    styles.head,
                    col.sortable &&
                      onSortChange &&
                      "cursor-pointer select-none transition-opacity hover:opacity-80",
                  )}
                  onClick={
                    col.sortable && onSortChange
                      ? () => handleSortClick(col.key)
                      : undefined
                  }
                >
                  <span className="inline-flex items-center gap-1">
                    {col.header}
                    {col.sortable && (
                      <PlainSortIcon
                        columnKey={col.key}
                        sort={sort}
                        order={order}
                      />
                    )}
                  </span>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {isEmpty ? (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={COLUMNS.length}
                  className={cn(styles.cell, "h-[320px] p-0 align-middle")}
                >
                  <div className="flex h-full items-center justify-center py-12">
                    {emptyContent}
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              rows.map((row) => (
                <TableRow key={row.id} className={styles.bodyRow}>
                  {COLUMNS.map((col) => (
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
      </div>

      <div className="md:hidden">
        {isEmpty ? (
          <div className="flex justify-center py-12">{emptyContent}</div>
        ) : (
          <div className="flex flex-col gap-3">
            {rows.map((row) => (
              <KeyValueCard key={row.id} items={getPushCampaignItems(row)} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
