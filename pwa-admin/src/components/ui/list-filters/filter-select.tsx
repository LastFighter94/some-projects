import { cn } from "@/lib/utils";
import { OUTLINE_SELECT_BASE } from "@/components/ui/list-filters/styles";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type FilterOption = { value: string; label: string };

export function FilterSelect({
  value,
  onValueChange,
  placeholder,
  options,
  className,
}: {
  value?: string;
  onValueChange?: (v: string) => void;
  placeholder: string;
  options: FilterOption[];
  className?: string;
}) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger
        variant="outlined"
        size="sm"
        className={cn(
          OUTLINE_SELECT_BASE,
          "h-10 w-full justify-between xl:h-9",
          className,
        )}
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
