import { cn } from "@/shared/lib/utils";
import { Input } from "@/shared/ui/kit/input";
import { Button } from "@/shared/ui/kit/button";
import { Label } from "@/shared/ui/kit/label";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/kit/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";

import { ComboboxMultiSelect } from "./combobox-multi-select";

import type {
  BooleanField,
  FilterDropdownProps,
  FilterField,
  FiltersState,
  MultiSelectField,
  NumberRangeField,
  SelectField,
  TextField,
} from "./types";

function setUnknownKey<S extends FiltersState>(state: S, key: keyof S & string, v: unknown): S {
  return { ...state, [key]: v } as S;
}

function isEmpty(v: unknown) {
  return v === undefined || v === null || v === "" || (typeof v === "number" && Number.isNaN(v));
}

function isEqual(a: unknown, b: unknown) {
  return a === b;
}

function hasActiveFilters<S extends FiltersState>(
  fields: FilterField<keyof S & string>[],
  value: S,
  defaultValue?: Partial<S>,
) {
  return fields.some((f) => {
    if (f.type === "numberRange") {
      const curMin = value[f.minKey];
      const curMax = value[f.maxKey];
      const defMin = defaultValue?.[f.minKey];
      const defMax = defaultValue?.[f.maxKey];

      if (isEmpty(curMin) && isEmpty(curMax)) return false;

      const minSame = isEqual(curMin, defMin) || (isEmpty(curMin) && isEmpty(defMin));
      const maxSame = isEqual(curMax, defMax) || (isEmpty(curMax) && isEmpty(defMax));

      return !(minSame && maxSame);
    }

    const key = f.key;
    const cur = value[key];
    const def = defaultValue?.[key];

    if (isEmpty(cur)) return false;

    const same = isEqual(cur, def) || (isEmpty(cur) && isEmpty(def));
    return !same;
  });
}

function parseMultiSelectValue(v: unknown): string[] {
  if (typeof v === "string" && v.trim()) {
    return v
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function MultiSelectControl<S extends FiltersState>({
  field,
  value,
  onChange,
}: {
  field: MultiSelectField<keyof S & string>;
  value: S;
  onChange: (next: S) => void;
}) {
  const strVal = (value[field.key] as string | undefined) ?? "";
  const selected = parseMultiSelectValue(strVal);
  const options = field.options;

  const handleChange = (next: string[]) => {
    const newStr = next.length ? next.join(",") : undefined;
    onChange(setUnknownKey(value, field.key, newStr));
  };

  return (
    <div className="grid gap-1.5">
      <Label className="text-sm">{field.label}</Label>
      <ComboboxMultiSelect
        options={options}
        value={selected}
        onChange={handleChange}
        placeholder={field.placeholder ?? "Select"}
      />
    </div>
  );
}

function TextControl<S extends FiltersState>({
  field,
  value,
  onChange,
}: {
  field: TextField<keyof S & string>;
  value: S;
  onChange: (next: S) => void;
}) {
  const v = (value[field.key] as string) ?? "";
  return (
    <div className="grid gap-1.5">
      <Label className="text-sm">{field.label}</Label>
      <Input
        value={v}
        placeholder={field.placeholder}
        onChange={(e) => onChange(setUnknownKey(value, field.key, e.target.value))}
      />
    </div>
  );
}

function SelectControl<S extends FiltersState>({
  field,
  value,
  onChange,
}: {
  field: SelectField<keyof S & string>;
  value: S;
  onChange: (next: S) => void;
}) {
  const v = (value[field.key] as string | undefined) ?? "";
  const clearable = field.clearable ?? true;

  return (
    <div className="grid gap-1.5">
      <Label className="text-sm">{field.label}</Label>

      <Select
        value={v}
        onValueChange={(next) => {
          if (clearable && next === "__any__") {
            onChange(setUnknownKey(value, field.key, undefined));
            return;
          }
          onChange(setUnknownKey(value, field.key, next));
        }}
      >
        <SelectTrigger>
          <SelectValue placeholder={field.placeholder ?? "Select"} />
        </SelectTrigger>

        <SelectContent>
          {clearable && <SelectItem value="__any__">Any</SelectItem>}
          {field.options.map((o) => (
            <SelectItem key={o.value} value={o.value}>
              {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function BooleanControl<S extends FiltersState>({
  field,
  value,
  onChange,
}: {
  field: BooleanField<keyof S & string>;
  value: S;
  onChange: (next: S) => void;
}) {
  const v = value[field.key] as boolean | undefined;
  const clearable = field.clearable ?? true;

  return (
    <div className="grid gap-1.5">
      <Label className="text-sm">{field.label}</Label>

      <Select
        value={v === undefined ? "__any__" : v ? "true" : "false"}
        onValueChange={(next) => {
          if (clearable && next === "__any__") {
            onChange(setUnknownKey(value, field.key, undefined));
            return;
          }
          onChange(setUnknownKey(value, field.key, next === "true"));
        }}
      >
        <SelectTrigger>
          <SelectValue placeholder="Any" />
        </SelectTrigger>
        <SelectContent>
          {clearable && <SelectItem value="__any__">Any</SelectItem>}
          <SelectItem value="true">{field.trueLabel ?? "Yes"}</SelectItem>
          <SelectItem value="false">{field.falseLabel ?? "No"}</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

function NumberRangeControl<S extends FiltersState>({
  field,
  value,
  onChange,
}: {
  field: NumberRangeField<keyof S & string>;
  value: S;
  onChange: (next: S) => void;
}) {
  const minVal = (value[field.minKey] as number | undefined) ?? "";
  const maxVal = (value[field.maxKey] as number | undefined) ?? "";

  const parse = (s: string) => {
    const n = Number(s);
    return Number.isFinite(n) ? n : undefined;
  };

  return (
    <div className="grid gap-1.5">
      <Label className="text-sm">{field.label}</Label>

      <div className="grid grid-cols-2 gap-2">
        <Input
          inputMode="numeric"
          placeholder={field.minPlaceholder ?? "min"}
          value={String(minVal)}
          onChange={(e) => onChange(setUnknownKey(value, field.minKey, parse(e.target.value)))}
        />
        <Input
          inputMode="numeric"
          placeholder={field.maxPlaceholder ?? "max"}
          value={String(maxVal)}
          onChange={(e) => onChange(setUnknownKey(value, field.maxKey, parse(e.target.value)))}
        />
      </div>
    </div>
  );
}

function FieldControl<S extends FiltersState>({
  field,
  value,
  onChange,
}: {
  field: FilterField<keyof S & string>;
  value: S;
  onChange: (next: S) => void;
}) {
  switch (field.type) {
    case "text":
      return <TextControl field={field} value={value} onChange={onChange} />;
    case "select":
      return <SelectControl field={field} value={value} onChange={onChange} />;
    case "multiSelect":
      return <MultiSelectControl field={field} value={value} onChange={onChange} />;
    case "boolean":
      return <BooleanControl field={field} value={value} onChange={onChange} />;
    case "numberRange":
      return <NumberRangeControl field={field} value={value} onChange={onChange} />;
    default:
      return null;
  }
}

export function FilterDropdown<S extends FiltersState>({
  title = "Filters",
  defaultValue,
  fields,
  value,
  onChange,
  onReset,
  resetLabel = "Reset",
  className,
  contentClassName,
  trigger,
}: FilterDropdownProps<S>) {
  const active = hasActiveFilters(fields, value, defaultValue);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        asChild
        className={cn(
          active &&
            "relative border-2 border-black overflow-visible after:content-[''] after:absolute after:right-1.5 after:top-1.5 after:h-2 after:w-2 after:rounded-full after:bg-primary",
        )}
      >
        {trigger}
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" sideOffset={8} className={cn("w-[360px] p-0", className)}>
        <div className="p-3">
          <DropdownMenuLabel className="px-0 py-0 text-sm font-semibold">{title}</DropdownMenuLabel>
        </div>

        <DropdownMenuSeparator />

        <div className={cn("max-h-[420px] overflow-auto p-3", contentClassName)}>
          <div className="grid gap-4">
            {fields.map((f) => (
              <FieldControl
                key={
                  f.type === "numberRange"
                    ? `${String(f.minKey)}-${String(f.maxKey)}`
                    : f.type === "multiSelect"
                      ? `multi-${String(f.key)}`
                      : String(f.key)
                }
                field={f}
                value={value}
                onChange={onChange}
              />
            ))}
          </div>
        </div>

        {onReset && (
          <>
            <DropdownMenuSeparator />
            <div className="flex justify-end p-3">
              <Button type="button" variant="outline" onClick={onReset}>
                {resetLabel}
              </Button>
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
