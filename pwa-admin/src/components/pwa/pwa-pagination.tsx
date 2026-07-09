import { ListTablePagination } from "@/components/ui/list-table/list-table-pagination";

export function PwaPagination({
  total,
  pageSize,
  onPageSize,
  page,
  onPage,
  variant = "plain",
}: {
  total: number;
  pageSize: number;
  onPageSize: (v: number) => void;
  page: number;
  onPage: (v: number) => void;
  variant?: "card" | "plain";
}) {
  return (
    <ListTablePagination
      page={page}
      perPage={pageSize}
      total={total}
      onPageChange={onPage}
      onPerPageChange={onPageSize}
      variant={variant}
    />
  );
}
