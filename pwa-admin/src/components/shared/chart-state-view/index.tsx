import { cn } from "@/lib/utils.ts";
import { Loader2 } from "lucide-react";
import type { ReactNode } from "react";

interface ChartStateViewProps {
  title?: string;
  withHint?: boolean;
  hint?: string;
  children?: ReactNode;
  isLoading?: boolean;
  isEmpty?: boolean;
  error?: string | null;
  className?: string;
}

/** Отображает состояние загрузки, ошибки или отсутствия данных для графиков */
export function ChartStateView(props: ChartStateViewProps) {
  const {
    title = "Нет данных",
    withHint = false,
    hint = " Попробуйте сбросить фильтры",
    children,
    isLoading,
    isEmpty,
    error,
    className,
  } = props;

  if (isLoading) {
    return (
      <div
        className={cn(
          "flex flex-1 items-center justify-center rounded-xl",
          className,
        )}
      >
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={cn(
          "flex flex-1 items-center justify-center rounded-xl px-6 text-center",
          className,
        )}
      >
        <p className="text-sm text-destructive">{error}</p>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div
        className={cn(
          "flex flex-1 flex-col items-center justify-center rounded-xl px-6 py-4 text-center",
          className,
        )}
      >
        <h3 className="text-base font-semibold text-foreground">{title}</h3>

        {withHint && (
          <p className="mt-2 max-w-[240px] text-sm text-muted-foreground">
            {hint}
          </p>
        )}
      </div>
    );
  }

  return children;
}
