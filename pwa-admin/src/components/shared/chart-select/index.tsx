import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select.tsx";
import type { SelectOption } from "@/lib/types/forms.ts";
import { cn } from "@/lib/utils.ts";

/** Select который используется для фильтрации графиков */
export function ChartSelect({
  value,
  onValueChange = () => {},
  placeholder,
  options,
}: {
  value?: string;
  onValueChange?: (v: string) => void;
  placeholder: string;
  options: SelectOption[];
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger
        variant="outlined"
        size="sm"
        className={cn(
          "cursor-pointer justify-between rounded-md-8 border border-select-border dark:border-select-border bg-select-bg dark:bg-select-bg px-2.5 text-sm font-normal text-foreground dark:text-1 shadow-xs transition-colors hover:bg-select-bg/20 data-placeholder:text-foreground dark:hover:bg-select-bg/60 dark:data-placeholder:text-1 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&_svg]:hover:text-foreground dark:[&_svg]:text-2 dark:[&_svg]:hover:text-white h-9 w-[140px]",
        )}
        value={value}
        clearable={true}
        onClear={() => onValueChange("")}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent position="popper" align="start">
        {options.map((o) => (
          <SelectItem key={o.value} value={o.value}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
