import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/shared/lib/utils";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/shared/ui/kit/dropdown-menu";
import type { FilterOption } from "./types";

type Props = {
  options: FilterOption[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
};

export function ComboboxMultiSelect({ options, value, onChange, placeholder = "Выберите" }: Props) {
  const [open, setOpen] = useState(false);

  const summary =
    value.length > 0
      ? value.map((v) => options.find((o) => o.value === v)?.label ?? v).join(", ")
      : placeholder;

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex min-h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 py-2 text-left text-sm outline-none",
            "hover:bg-accent/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            "data-[state=open]:bg-accent/50",
          )}
        >
          <span className={cn("truncate", value.length === 0 && "text-muted-foreground")}>
            {summary}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        sideOffset={4}
        className="max-h-48 p-1"
        onCloseAutoFocus={(e) => e.preventDefault()}
      >
        {options.map((opt) => (
          <DropdownMenuCheckboxItem
            key={opt.value}
            checked={value.includes(opt.value)}
            onCheckedChange={(checked) => {
              if (checked) {
                if (!value.includes(opt.value)) onChange([...value, opt.value]);
              } else {
                onChange(value.filter((x) => x !== opt.value));
              }
            }}
            onSelect={(e) => e.preventDefault()}
          >
            {opt.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
