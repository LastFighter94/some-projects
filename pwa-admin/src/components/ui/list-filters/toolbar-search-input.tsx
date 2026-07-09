import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { OUTLINE_SEARCH_INPUT } from "@/components/ui/list-filters/styles";

export function ToolbarSearchInput({
  value,
  onChange,
  placeholder = "Поиск",
  className,
  inputClassName,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  inputClassName?: string;
}) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3 -translate-y-1/2 text-[#737373] dark:text-[#737F8B]" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={cn(
          OUTLINE_SEARCH_INPUT,
          "h-10 w-full pl-8 xl:h-9",
          inputClassName,
        )}
      />
    </div>
  );
}
