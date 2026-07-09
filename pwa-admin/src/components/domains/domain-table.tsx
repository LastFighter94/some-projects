import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, ChevronsUpDown } from "lucide-react";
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
import { PLAIN_TABLE_STYLES } from "@/components/ui/list-table/list-table-styles";
import { TableLoadingState } from "@/components/ui/list-table/table-loading-state";
import { TableStatePanel } from "@/components/ui/list-table/table-state-panel";
import { dateUtils } from "@/lib/utils/date";
import { DomainNsBadge } from "./domain-ns-badge";
import { DOMAIN_SOURCE_LABELS, getDomainItems } from "./domain-items";
import type { Domain, DomainListParams } from "@/api/domains";
import type { ApiException } from "@/lib/api/types";

const styles = PLAIN_TABLE_STYLES;

type SortOrder = "asc" | "desc";
type SortKey = NonNullable<DomainListParams["sort"]>;

function SortIcon({
  columnKey,
  sort,
  order,
}: {
  columnKey: SortKey;
  sort?: SortKey;
  order?: SortOrder;
}) {
  if (sort !== columnKey) {
    return <ChevronsUpDown className="size-3 opacity-50" />;
  }
  return order === "asc" ? (
    <ArrowUp className="size-3" />
  ) : (
    <ArrowDown className="size-3" />
  );
}

function ColumnHead({
  label,
  sortKey,
  sort,
  order,
  onSort,
}: {
  label: string;
  sortKey?: SortKey;
  sort?: SortKey;
  order?: SortOrder;
  onSort?: (key: SortKey, order: SortOrder) => void;
}) {
  const sortable = Boolean(sortKey && onSort);
  return (
    <TableHead
      className={cn(styles.head, sortable && "cursor-pointer select-none")}
      onClick={
        sortable && sortKey
          ? () => {
              const next: SortOrder =
                sort === sortKey && order === "asc" ? "desc" : "asc";
              onSort!(sortKey, next);
            }
          : undefined
      }
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {sortable && sortKey && (
          <SortIcon columnKey={sortKey} sort={sort} order={order} />
        )}
      </span>
    </TableHead>
  );
}

type Props = {
  rows: Domain[];
  loading?: boolean;
  error?: ApiException | null;
  emptyState?: ReactNode;
  sort?: SortKey;
  order?: SortOrder;
  onSortChange?: (key: SortKey, order: SortOrder) => void;
};

export function DomainTable({
  rows,
  loading,
  error,
  emptyState,
  sort,
  order,
  onSortChange,
}: Props) {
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
  const columnCount = 5;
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
              <ColumnHead
                label="Домен"
                sortKey="name"
                sort={sort}
                order={order}
                onSort={onSortChange}
              />
              <ColumnHead label="Статус NS" />
              <ColumnHead label="Привязка к PWA" />
              <ColumnHead label="Способ" />
              <ColumnHead
                label="Добавлен"
                sortKey="created_at"
                sort={sort}
                order={order}
                onSort={onSortChange}
              />
            </TableRow>
          </TableHeader>
          <TableBody>
            {isEmpty ? (
              <TableRow className="hover:bg-transparent">
                <TableCell
                  colSpan={columnCount}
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
                  <TableCell className={cn(styles.cell, "font-medium")}>
                    {row.name}
                  </TableCell>
                  <TableCell className={styles.cell}>
                    <DomainNsBadge status={row.status} />
                  </TableCell>
                  <TableCell className={styles.cell}>
                    {row.pwa_id != null ? `PWA #${row.pwa_id}` : "—"}
                  </TableCell>
                  <TableCell className={styles.cell}>
                    {DOMAIN_SOURCE_LABELS[row.source] ?? row.source}
                  </TableCell>
                  <TableCell className={styles.cell}>
                    {dateUtils.shortDate(row.created_at)}
                  </TableCell>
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
              <KeyValueCard key={row.id} items={getDomainItems(row)} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
