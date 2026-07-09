import * as React from "react";
import { Popover as PopoverPrimitive } from "radix-ui";
import { CheckIcon, ChevronDownIcon, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";

export type MultiSelectOption = { value: string; label: string };

type MultiSelectProps = {
  options?: MultiSelectOption[];
  value: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
  /** Free-form mode: user can type and press Enter to add new values */
  creatable?: boolean;
};

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[6px] bg-secondary px-2 py-0.5 text-xs font-medium text-secondary-foreground">
      {label}
      <span
        role="button"
        aria-label={`Удалить ${label}`}
        tabIndex={-1}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onRemove();
        }}
        className="cursor-pointer text-muted-foreground hover:text-foreground"
      >
        <XIcon className="size-3" />
      </span>
    </span>
  );
}

/** Inline creatable chip-input — no popover, free-form text */
function CreatableInput({
  value,
  onChange,
  placeholder,
  disabled,
}: {
  value: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
}) {
  const [input, setInput] = React.useState("");
  const containerRef = React.useRef<HTMLDivElement>(null);

  function addValue(raw: string) {
    const trimmed = raw.trim().replace(/,$/, "");
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInput("");
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if ((e.key === "Enter" || e.key === ",") && input.trim()) {
      e.preventDefault();
      addValue(input);
    }
    if (e.key === "Backspace" && !input && value.length > 0) {
      onChange(value.slice(0, -1));
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-[8px] border border-input bg-background px-3 py-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.1)] focus-within:border-ring focus-within:ring-1 focus-within:ring-ring",
        disabled && "cursor-not-allowed opacity-50",
      )}
      onClick={() => containerRef.current?.querySelector("input")?.focus()}
    >
      {value.map((val) => (
        <Chip
          key={val}
          label={val}
          onRemove={() => onChange(value.filter((v) => v !== val))}
        />
      ))}
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => input.trim() && addValue(input)}
        placeholder={value.length === 0 ? placeholder : ""}
        disabled={disabled}
        className="min-w-[80px] flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none disabled:cursor-not-allowed"
      />
    </div>
  );
}

/** Popover combobox with predefined options and optional search */
function ComboSelect({
  options,
  value,
  onChange,
  placeholder,
  searchPlaceholder = "Поиск...",
  disabled,
}: {
  options: MultiSelectOption[];
  value: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  const labelMap = React.useMemo(
    () => Object.fromEntries(options.map((o) => [o.value, o.label])),
    [options],
  );

  const filtered = options.filter(
    (opt) =>
      opt.label != null &&
      opt.label.toLowerCase().includes(search.toLowerCase()),
  );

  function toggle(val: string) {
    onChange(
      value.includes(val) ? value.filter((v) => v !== val) : [...value, val],
    );
  }

  return (
    <PopoverPrimitive.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) setSearch("");
      }}
    >
      <PopoverPrimitive.Trigger asChild disabled={disabled}>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-[8px] border border-input bg-background px-3 py-1.5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.1)]",
            "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
            disabled && "cursor-not-allowed opacity-50",
          )}
        >
          {value.length > 0 ? (
            <div className="flex flex-1 flex-wrap gap-1.5">
              {value.map((val) => (
                <Chip
                  key={val}
                  label={labelMap[val] ?? val}
                  onRemove={() => onChange(value.filter((v) => v !== val))}
                />
              ))}
            </div>
          ) : (
            <span className="flex-1 text-sm text-muted-foreground">
              {placeholder}
            </span>
          )}
          <ChevronDownIcon
            className={cn(
              "ml-auto size-4 shrink-0 text-muted-foreground transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={4}
          className={cn(
            "z-50 w-[var(--radix-popover-trigger-width)] rounded-[8px] border border-border bg-popover shadow-md",
            "data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95",
            "data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95",
          )}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            inputRef.current?.focus();
          }}
        >
          {/* Search */}
          <div className="flex items-center border-b border-border px-3">
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-9 w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
            />
          </div>

          {/* Options */}
          <div className="max-h-56 overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <p className="px-3 py-2 text-sm text-muted-foreground">
                Ничего не найдено
              </p>
            ) : (
              filtered.map((opt) => {
                const selected = value.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => toggle(opt.value)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-[6px] px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-muted",
                      selected && "bg-muted/50",
                    )}
                  >
                    <span className="flex-1 text-left">{opt.label}</span>
                    {selected && (
                      <CheckIcon className="size-4 shrink-0 text-primary" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

export function MultiSelect({
  options = [],
  value,
  onChange,
  placeholder = "Выберите...",
  searchPlaceholder,
  disabled,
  creatable,
}: MultiSelectProps) {
  if (creatable && options.length === 0) {
    return (
      <CreatableInput
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
      />
    );
  }

  return (
    <ComboSelect
      options={options}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      searchPlaceholder={searchPlaceholder}
      disabled={disabled}
    />
  );
}
