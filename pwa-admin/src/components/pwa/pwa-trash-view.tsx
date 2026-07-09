import type { ReactNode } from "react";
import { ListTable } from "@/components/ui/list-table";
import type { ColumnDef } from "@/components/ui/list-table";
import type { ApiException } from "@/lib/api/types";
import type { SortOrder } from "@/components/ui/list-table";

type Props<TRow> = {
  columns: ColumnDef<TRow>[];
  data: TRow[];
  getRowKey: (row: TRow) => string | number;
  loading?: boolean;
  error?: ApiException | null;
  total: number;
  page: number;
  perPage: number;
  sort?: string;
  order?: SortOrder;
  onPageChange: (page: number) => void;
  onPerPageChange: (perPage: number) => void;
  onSortChange?: (key: string, order: SortOrder) => void;
  toolbar?: ReactNode;
};

export function PwaTrashView<TRow>({
  columns,
  data,
  getRowKey,
  loading,
  error,
  total,
  page,
  perPage,
  sort,
  order,
  onPageChange,
  onPerPageChange,
  onSortChange,
  toolbar,
}: Props<TRow>) {
  return (
    <ListTable
      variant="plain"
      columns={columns}
      data={data}
      getRowKey={getRowKey}
      loading={loading}
      error={error}
      total={total}
      page={page}
      perPage={perPage}
      sort={sort}
      order={order}
      onPageChange={onPageChange}
      onPerPageChange={onPerPageChange}
      onSortChange={onSortChange}
      toolbar={toolbar}
      emptyState={<span>Корзина пуста</span>}
    />
  );
}
