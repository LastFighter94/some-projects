import { TableCell, TableRow } from "@/components/ui/table.tsx";
import type { TableRowType } from "@/components/ui/table/types.ts";
import { cn } from "@/lib/utils.ts";
import { Loader2 } from "lucide-react";

interface TableStateViewProps {
  /** Список колонок */
  cols?: string[];

  /** Список рядов с данными */
  rows?: TableRowType[];

  title?: string;
  withHint?: boolean;
  hint?: string;
  isLoading?: boolean;
  error?: string | null;
  className?: string;
}

/** Отображает состояние загрузки, ошибки или отсутствия данных для таблиц */
export function TableStateView(props: TableStateViewProps) {
  const {
    cols = [],
    rows = [],
    title = "Нет данных",
    withHint = false,
    hint = " Попробуйте сбросить фильтры",
    isLoading,
    error,
    className,
  } = props;

  if (isLoading) {
    return (
      <TableRow className="border-sidebar-border dark:border-muted">
        <TableCell
          colSpan={cols.length}
          className={cn(
            "h-[210px] px-3 py-8 text-xs text-muted-foreground",
            className,
          )}
        >
          <div className="flex w-full items-center justify-center">
            <Loader2 className="size-6 animate-spin text-muted-foreground" />
          </div>
        </TableCell>
      </TableRow>
    );
  }

  if (error) {
    return (
      <TableRow className="hover:bg-transparent">
        <TableCell
          colSpan={cols.length}
          className={cn("h-[210px] text-center align-middle", className)}
        >
          <p className="text-sm text-destructive">{error}</p>
        </TableCell>
      </TableRow>
    );
  }

  if (rows.length === 0) {
    return (
      <TableRow className="border-sidebar-border dark:border-muted">
        <TableCell
          colSpan={cols.length}
          className={cn("h-[210px] text-xs text-muted-foreground", className)}
        >
          <div className="flex flex-col justify-center items-center text-center px-3 py-8">
            <h3 className="text-base font-semibold text-foreground">{title}</h3>

            {withHint && (
              <p className="mt-2 max-w-[240px] text-sm text-muted-foreground">
                {hint}
              </p>
            )}
          </div>
        </TableCell>
      </TableRow>
    );
  }

  return rows.map((row) => (
    <TableRow key={row.id} className="border-sidebar-border dark:border-muted">
      {cols.map((col, i) => (
        <TableCell
          key={col}
          className="px-3 py-3.5 text-xs tabular-nums text-foreground dark:text-1"
        >
          {row.cells[i]}
        </TableCell>
      ))}
    </TableRow>
  ));
}
