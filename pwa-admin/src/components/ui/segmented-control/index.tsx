import type { SegmentedOption } from "./types.ts";
import { cn } from "@/lib/utils.ts";

type SegmentedControlProps<T extends string> = {
  value: T;
  options: SegmentedOption<T>[];
  onChange: (value: T) => void;
  className?: string;
  fullWidth?: boolean;
};

export function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
  className,
  fullWidth = false,
}: SegmentedControlProps<T>) {
  return (
    <div
      className={cn(
        "h-9 items-center rounded-md-8 bg-table-bg border border-sidebar-border shadow-xs dark:shadow-none dark:border-none overflow-hidden",
        fullWidth ? "flex w-full 2xl:inline-flex 2xl:w-auto" : "inline-flex",
        className,
      )}
    >
      {options.map((opt, index) => {
        const isSelected: boolean = value === opt.value;

        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "h-full whitespace-nowrap px-4 text-sm font-medium transition-colors cursor-pointer bg-transparent text-foreground dark:text-2",
              fullWidth ? "flex-1 2xl:flex-none" : "shrink-0",
              {
                "bg-primary text-white dark:text-1": isSelected,
                "hover:bg-table-header-bg": !isSelected,
              },
              {
                "border-l border-sidebar-border dark:border-muted": index !== 0,
              },
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
