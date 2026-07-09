import { useCallback, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

import type { DropcatchListKey, DropcatchQuery } from "@/entities/dropcatch/model/types";
import { detectTldInput } from "@/entities/domain/lib/detect-tld-input";
import {
  dropcatchFilterFields,
  HOT_DOMAIN_TYPE_OPTIONS,
  HOT_DOMAINS_SORT_BY_OPTIONS,
} from "@/entities/domain/model/filters.schema";
import { useDropcatchStoreByKey } from "@/features/dropcatch-features/model/store";
import type {
  BooleanField,
  FilterField,
  FiltersState,
  MultiSelectField,
  NumberRangeField,
  SelectField,
  TextField,
} from "@/shared/ui/table-filters/types";
import { ComboboxMultiSelect } from "@/shared/ui/table-filters/combobox-multi-select";
import { Button } from "@/shared/ui/kit/button";
import { Input } from "@/shared/ui/kit/input";
import { Label } from "@/shared/ui/kit/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/kit/select";
import { cn } from "@/shared/lib/utils";

type DropcatchFiltersBarProps = {
  listKey: DropcatchListKey;
  collapsed: boolean;
  onToggleCollapsed: () => void;
};

function setUnknownKey<S extends FiltersState>(state: S, key: keyof S & string, v: unknown): S {
  return { ...state, [key]: v } as S;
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
    <div className="grid gap-1">
      <Label className="text-[11px] leading-none text-muted-foreground">{field.label}</Label>
      <Input
        value={v}
        placeholder={field.placeholder}
        onChange={(e) => onChange(setUnknownKey(value, field.key, e.target.value))}
        className="h-8 text-xs"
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
    <div className="grid gap-1">
      <Label className="text-[11px] leading-none text-muted-foreground">{field.label}</Label>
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
        <SelectTrigger size="sm" className="w-full text-xs">
          <SelectValue placeholder={field.placeholder ?? "Select"} />
        </SelectTrigger>
        <SelectContent>
          {clearable ? <SelectItem value="__any__">Any</SelectItem> : null}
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
  return (
    <div className="grid gap-1">
      <Label className="text-[11px] leading-none text-muted-foreground">{field.label}</Label>
      <ComboboxMultiSelect
        options={options}
        value={selected}
        onChange={(next) => {
          const newStr = next.length ? next.join(",") : undefined;
          onChange(setUnknownKey(value, field.key, newStr));
        }}
        placeholder={field.placeholder ?? "Select"}
      />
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
  const trueLabel = field.trueLabel ?? "Yes";
  const falseLabel = field.falseLabel ?? "No";
  const stringVal = v === true ? "true" : v === false ? "false" : "__any__";

  return (
    <div className="grid gap-1">
      <Label className="text-[11px] leading-none text-muted-foreground">{field.label}</Label>
      <Select
        value={stringVal}
        onValueChange={(next) => {
          if (next === "__any__") {
            onChange(setUnknownKey(value, field.key, undefined));
            return;
          }
          onChange(setUnknownKey(value, field.key, next === "true"));
        }}
      >
        <SelectTrigger size="sm" className="w-full text-xs">
          <SelectValue placeholder="Any" />
        </SelectTrigger>
        <SelectContent>
          {clearable ? <SelectItem value="__any__">Any</SelectItem> : null}
          <SelectItem value="true">{trueLabel}</SelectItem>
          <SelectItem value="false">{falseLabel}</SelectItem>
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
    <div className="grid gap-1">
      <Label className="text-[11px] leading-none text-muted-foreground">{field.label}</Label>
      <div className="grid grid-cols-2 gap-1.5">
        <Input
          inputMode="numeric"
          placeholder={field.minPlaceholder ?? "min"}
          value={String(minVal)}
          onChange={(e) => onChange(setUnknownKey(value, field.minKey, parse(e.target.value)))}
          className="h-8 text-xs"
        />
        <Input
          inputMode="numeric"
          placeholder={field.maxPlaceholder ?? "max"}
          value={String(maxVal)}
          onChange={(e) => onChange(setUnknownKey(value, field.maxKey, parse(e.target.value)))}
          className="h-8 text-xs"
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

type DropcatchFiltersBarPanelProps = {
  listKey: DropcatchListKey;
  filters: DropcatchQuery;
  setFilters: (patch: Partial<DropcatchQuery>) => void;
  resetFilters: () => void;
  setPage: (page: number) => void;
};

function DropcatchFiltersBarPanel({
  listKey,
  filters,
  setFilters,
  resetFilters,
  setPage,
}: DropcatchFiltersBarPanelProps) {
  const [draftFilters, setDraftFilters] = useState<DropcatchQuery>(filters);
  const [draftSearch, setDraftSearch] = useState(() =>
    typeof filters.search === "string" ? filters.search : "",
  );

  const sortOrderField = useMemo(
    () =>
      dropcatchFilterFields.find((field) => field.type === "select" && field.key === "sort_order"),
    [],
  );
  const layoutFields = useMemo(() => {
    const fields = dropcatchFilterFields
      .filter((field) => {
        if (field.type === "select" && field.key === "sort_order") return false;
        if (field.key === "found_on_auction" && listKey !== "forsale") return false;
        return true;
      })
      .map((field) => {
        if (listKey === "hot-domains" && field.type === "select" && field.key === "sort_by") {
          return { ...field, options: HOT_DOMAINS_SORT_BY_OPTIONS };
        }
        return field;
      });

    if (listKey === "hot-domains") {
      fields.unshift({
        key: "type",
        type: "select",
        label: "Type",
        options: HOT_DOMAIN_TYPE_OPTIONS,
      } as (typeof fields)[number]);
    }

    return fields;
  }, [listKey]);

  const applySearch = useCallback(() => {
    const raw = draftSearch.trim() || undefined;
    const tlds = raw ? detectTldInput(raw) : null;
    setPage(1);
    if (tlds) {
      setFilters({ ...draftFilters, search: undefined, tld: tlds.join(",") });
      return;
    }
    setFilters({ ...draftFilters, search: raw, tld: undefined });
  }, [draftFilters, draftSearch, setFilters, setPage]);

  const applyFilters = useCallback(() => {
    const raw = draftSearch.trim() || undefined;
    setPage(1);
    setFilters({ ...draftFilters, search: raw });
  }, [draftFilters, draftSearch, setFilters, setPage]);

  const resetAll = useCallback(() => {
    resetFilters();
    setDraftFilters({});
    setDraftSearch("");
  }, [resetFilters]);

  return (
    <div className="space-y-3 px-3 py-3">
      <div className="flex items-center gap-2">
        <div className="flex h-9 flex-1 items-center rounded-sm border border-black/25 px-2.5">
          <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <Input
            value={draftSearch}
            onChange={(e) => setDraftSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applySearch();
              }
            }}
            placeholder="Search"
            className="ml-2 h-full flex-1 border-0 bg-transparent p-0 text-xs shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
          />
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-9 px-3"
          onClick={applySearch}
        >
          Search
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {layoutFields.map((field) => (
          <div
            key={
              field.type === "numberRange"
                ? `${String(field.minKey)}-${String(field.maxKey)}`
                : field.type === "multiSelect"
                  ? `multi-${String(field.key)}`
                  : String(field.key)
            }
            className="col-span-1"
          >
            {field.type === "select" && field.key === "sort_by" && sortOrderField ? (
              <div className="grid grid-cols-2 gap-2">
                <FieldControl field={field} value={draftFilters} onChange={setDraftFilters} />
                <FieldControl
                  field={sortOrderField}
                  value={draftFilters}
                  onChange={setDraftFilters}
                />
              </div>
            ) : (
              <FieldControl field={field} value={draftFilters} onChange={setDraftFilters} />
            )}
          </div>
        ))}
        <div className="col-span-1 col-start-1 flex items-end justify-start gap-2 md:col-start-3 lg:col-start-4 xl:col-start-5 2xl:col-start-6 md:justify-end">
          <Button type="button" variant="outline" size="sm" className="h-8 px-3" onClick={resetAll}>
            Reset
          </Button>
          <Button type="button" size="sm" className="h-8 px-3" onClick={applyFilters}>
            Apply
          </Button>
        </div>
      </div>
    </div>
  );
}

export function DropcatchFiltersBar({
  listKey,
  collapsed,
  onToggleCollapsed,
}: DropcatchFiltersBarProps) {
  const store = useDropcatchStoreByKey(listKey);
  const { filters, setFilters, resetFilters, setPage } = store;

  return (
    <section className="rounded-2xl border border-black/25 bg-card">
      <div
        className={cn(
          "flex items-center justify-between gap-2 px-3 py-2",
          !collapsed && "border-b border-black/15",
        )}
      >
        <h2 className="text-sm font-medium">Search and filters</h2>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-8 px-2.5"
          onClick={onToggleCollapsed}
        >
          {collapsed ? (
            <ChevronDown className="h-4 w-4 mr-1" />
          ) : (
            <ChevronUp className="h-4 w-4 mr-1" />
          )}
          {collapsed ? "Expand" : "Collapse"}
        </Button>
      </div>

      {!collapsed ? (
        <DropcatchFiltersBarPanel
          key={listKey}
          listKey={listKey}
          filters={filters}
          setFilters={setFilters}
          resetFilters={resetFilters}
          setPage={setPage}
        />
      ) : null}
    </section>
  );
}
