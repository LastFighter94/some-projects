import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { OUTLINE_ICON_BTN } from "@/components/pwa/pwa-outline-btn";
import { OUTLINE_SELECT_BASE } from "@/components/ui/list-filters/styles";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

function pagesToShow(page: number, count: number): (number | "...")[] {
  if (count <= 5) return Array.from({ length: count }, (_, i) => i + 1);
  const out: (number | "...")[] = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(count - 1, page + 1);
  if (start > 2) out.push("...");
  for (let i = start; i <= end; i++) out.push(i);
  if (end < count - 1) out.push("...");
  out.push(count);
  return out;
}

type Props = {
  page: number;
  perPage: number;
  total: number;
  onPageChange: (page: number) => void;
  onPerPageChange?: (perPage: number) => void;
  className?: string;
  variant?: "card" | "plain";
};

export function ListTablePagination({
  page,
  perPage,
  total,
  onPageChange,
  onPerPageChange,
  className,
  variant = "card",
}: Props) {
  const pageCount = Math.max(1, Math.ceil(total / perPage));
  const pages = pagesToShow(page, pageCount);
  const isPlain = variant === "plain";

  return (
    <div
      className={cn(
        "flex items-center justify-between px-0",
        !isPlain && "px-4",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 text-sm",
          isPlain
            ? "font-medium text-[#0A0A0A] dark:text-[#F8FAFC]"
            : "text-foreground dark:text-[#F8FAFC]",
        )}
      >
        <span>Показать строк</span>
        <Select
          value={String(perPage)}
          onValueChange={(v) => onPerPageChange?.(Number(v))}
          disabled={!onPerPageChange}
        >
          <SelectTrigger
            variant="outlined"
            size="sm"
            className={cn(
              OUTLINE_SELECT_BASE,
              "h-9 w-[72px] dark:text-[#F8FAFC] dark:data-placeholder:text-[#737F8B] dark:[&_svg]:text-[#F8FAFC]",
            )}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            position="popper"
            side="top"
            align="start"
            sideOffset={6}
            className="min-w-[72px]"
          >
            {PAGE_SIZE_OPTIONS.map((n) => (
              <SelectItem key={n} value={String(n)}>
                {n}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Предыдущая страница"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className={cn(
            "inline-flex size-8 cursor-pointer items-center justify-center disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3",
            isPlain ? "text-[#0A0A0A] dark:text-[#F8FAFC]" : "text-foreground",
          )}
        >
          <ChevronLeft />
        </button>

        {pages.map((p, i) =>
          p === "..." ? (
            <span
              key={`gap-${i}`}
              className={cn(
                "px-1 text-sm",
                isPlain
                  ? "text-[#0A0A0A] dark:text-[#737F8B]"
                  : "text-muted-foreground",
              )}
            >
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              className={
                p === page
                  ? OUTLINE_ICON_BTN
                  : cn(
                      "inline-flex size-8 cursor-pointer items-center justify-center text-sm font-medium transition-opacity hover:opacity-80",
                      isPlain
                        ? "text-[#0A0A0A] dark:text-[#F8FAFC]"
                        : "text-foreground",
                    )
              }
            >
              {p}
            </button>
          ),
        )}

        <button
          type="button"
          aria-label="Следующая страница"
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
          className={cn(
            "inline-flex size-8 cursor-pointer items-center justify-center disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-3",
            isPlain ? "text-[#0A0A0A] dark:text-[#F8FAFC]" : "text-foreground",
          )}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}
