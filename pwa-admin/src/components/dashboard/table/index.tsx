import { DASHBOARD_TABLE_STATUS_CONFIG } from "./constants.ts";
import type { DashboardTableRowType } from "./types.ts";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export type DashboardTableProps = {
  /** Заголовок мини-таблицы, расположен сверху слева */
  title?: string;

  /** Текст для кнопки в хедере */
  actionLabel?: string;

  /** Набор рядов отображаемых в таблице */
  items?: DashboardTableRowType[];

  /** Действие на клик кнопки в хедере */
  onActionClick?: () => void;
};

export function DashboardTable({
  title,
  actionLabel,
  items = [],
  onActionClick,
}: DashboardTableProps) {
  return (
    <div className="flex flex-col rounded-xl-14 bg-table-bg dark:shadow-sh-light overflow-hidden border border-table-border">
      <div className="flex flex-row items-center justify-between px-4 h-12.5 bg-table-header-bg">
        <h3 className="text-base font-semibold text-foreground dark:text-1 leading-5">
          {title}
        </h3>
        <Button
          variant="header"
          size="sm"
          onClick={onActionClick}
          className="text-sm font-medium px-3"
        >
          {actionLabel}
        </Button>
      </div>

      <div className="flex flex-col">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={cn("flex items-center justify-between h-9 px-4", {
              "border-t border-table-border": index > 0,
            })}
          >
            <span className="text-sm font-medium text-foreground dark:text-1">
              {item.name}
            </span>
            <RowValue item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}

function RowValue({ item }: { item: DashboardTableRowType }) {
  if (item.value != null) {
    return (
      <span className="text-sm text-foreground dark:text-1">{item.value}</span>
    );
  }

  if (!item.status) return null;

  const {
    label,
    className,
    icon: Icon,
    badge,
  } = DASHBOARD_TABLE_STATUS_CONFIG[item.status];
  const text = item.label ?? label;

  /** Если это не бейдж статуса, то отображаем просто в виде текста */
  if (!badge) {
    return (
      <span className={cn("text-sm text-foreground dark:text-1", className)}>
        {text}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md-8 border px-3 h-5.5 text-xs font-medium",
        className,
      )}
    >
      {Icon && <Icon aria-hidden="true" className="size-3.5" />}
      {text}
    </span>
  );
}
