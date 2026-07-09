import { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

import { CHECK_TYPE_OPTIONS, ERROR_TYPE_OPTIONS } from "@/entities/check-error";
import {
  DATE_PRESET_LABELS,
  detectPreset,
  fromDateTimeLocalValue,
  rangeForPreset,
  toDateTimeLocalValue,
  type DateRangePreset,
} from "@/pages/check-errors/lib/date-range";
import type {
  CheckErrorsParams,
  CheckErrorsParamsPatch,
} from "@/pages/check-errors/lib/use-check-errors-params";
import { Button } from "@/shared/ui/kit/button/button";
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

type Draft = {
  preset: DateRangePreset;
  from: string | undefined;
  to: string | undefined;
  /** Пустая строка — любой тип (нет фильтра). */
  check_type: string;
  /** Пустая строка — любой тип (нет фильтра). */
  error_type: string;
  source: string;
  domain: string;
  http_status: string;
  is_resolved: "false" | "true" | "any";
};

const PRESETS: DateRangePreset[] = ["1h", "24h", "7d", "30d", "custom"];

/** Из URL/API: один тип; если в параметре был список через запятую — первый токен. */
function firstCsvToken(v: string | undefined): string {
  const raw = v?.split(",")[0]?.trim();
  return raw ?? "";
}

function paramsToDraft(params: CheckErrorsParams): Draft {
  const preset = detectPreset(params.from, params.to);
  return {
    preset,
    from: params.from,
    to: params.to,
    check_type: firstCsvToken(params.check_type),
    error_type: firstCsvToken(params.error_type),
    source: params.source ?? "",
    domain: params.domain ?? "",
    http_status: params.http_status != null ? String(params.http_status) : "",
    is_resolved:
      params.is_resolved === true ? "true" : params.is_resolved === false ? "false" : "any",
  };
}

function draftToPatch(draft: Draft): CheckErrorsParamsPatch {
  const httpStatus = draft.http_status ? Number(draft.http_status) : undefined;
  return {
    from: draft.from,
    to: draft.to,
    check_type: draft.check_type.trim() || undefined,
    error_type: draft.error_type.trim() || undefined,
    source: draft.source.trim() || undefined,
    domain: draft.domain.trim() || undefined,
    http_status: Number.isFinite(httpStatus) ? httpStatus : undefined,
    is_resolved:
      draft.is_resolved === "true" ? true : draft.is_resolved === "false" ? false : undefined,
  };
}

type Props = {
  params: CheckErrorsParams;
  applyFilters: (patch: CheckErrorsParamsPatch) => void;
  resetFilters: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
};

export function CheckErrorsFiltersBar({
  params,
  applyFilters,
  resetFilters,
  collapsed,
  onToggleCollapsed,
}: Props) {
  const [draft, setDraft] = useState<Draft>(() => paramsToDraft(params));

  useEffect(() => {
    setDraft(paramsToDraft(params));
  }, [params]);

  const handlePreset = useCallback((preset: DateRangePreset) => {
    setDraft((d) => {
      if (preset === "custom") {
        return { ...d, preset, from: d.from, to: d.to };
      }
      const range = rangeForPreset(preset);
      return { ...d, preset, from: range.from, to: range.to };
    });
  }, []);

  const handleApply = useCallback(() => {
    applyFilters(draftToPatch(draft));
  }, [draft, applyFilters]);

  const handleReset = useCallback(() => {
    setDraft(paramsToDraft({ page: 1, id: null }));
    resetFilters();
  }, [resetFilters]);

  const isResolvedInfo = useMemo(() => {
    if (draft.is_resolved === "false") return "Show only unresolved";
    if (draft.is_resolved === "true") return "Show only resolved";
    return "Show all errors";
  }, [draft.is_resolved]);

  return (
    <section className="rounded-2xl border border-black/15 bg-card">
      <div
        className={cn(
          "flex items-center justify-between gap-2 px-3 py-2",
          !collapsed && "border-b border-black/10",
        )}
      >
        <h2 className="text-sm font-medium">Filters</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground hidden sm:inline">{isResolvedInfo}</span>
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
      </div>

      {!collapsed ? (
        <div className="space-y-3 px-3 py-3">
          {/* Preset chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <Label className="text-[11px] leading-none text-muted-foreground mr-1">
              Date range
            </Label>
            {PRESETS.map((p) => {
              const active = draft.preset === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => handlePreset(p)}
                  className={cn(
                    "inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-black/15 bg-background hover:bg-muted text-foreground/80",
                  )}
                >
                  {DATE_PRESET_LABELS[p]}
                </button>
              );
            })}
          </div>

          {draft.preset === "custom" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="grid gap-1">
                <Label className="text-[11px] leading-none text-muted-foreground">From</Label>
                <Input
                  type="datetime-local"
                  value={toDateTimeLocalValue(draft.from)}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, from: fromDateTimeLocalValue(e.target.value) }))
                  }
                  className="h-9 text-xs"
                />
              </div>
              <div className="grid gap-1">
                <Label className="text-[11px] leading-none text-muted-foreground">To</Label>
                <Input
                  type="datetime-local"
                  value={toDateTimeLocalValue(draft.to)}
                  onChange={(e) =>
                    setDraft((d) => ({ ...d, to: fromDateTimeLocalValue(e.target.value) }))
                  }
                  className="h-9 text-xs"
                />
              </div>
            </div>
          ) : null}

          {/* Селекты: w-full — в ките у триггера по умолчанию w-fit. min-w-0 на ячейках сетки. */}
          <div className="grid min-w-0 grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <div className="grid min-w-0 gap-1">
              <Label className="text-[11px] leading-none text-muted-foreground">Check type</Label>
              <Select
                value={draft.check_type || "any"}
                onValueChange={(v) => setDraft((d) => ({ ...d, check_type: v === "any" ? "" : v }))}
              >
                <SelectTrigger className="h-9 w-full min-w-0 text-xs">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  {CHECK_TYPE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid min-w-0 gap-1">
              <Label className="text-[11px] leading-none text-muted-foreground">Error type</Label>
              <Select
                value={draft.error_type || "any"}
                onValueChange={(v) => setDraft((d) => ({ ...d, error_type: v === "any" ? "" : v }))}
              >
                <SelectTrigger className="h-9 w-full min-w-0 text-xs">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  {ERROR_TYPE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid min-w-0 gap-1">
              <Label className="text-[11px] leading-none text-muted-foreground">Source</Label>
              <Input
                value={draft.source}
                placeholder="e.g. wayback"
                onChange={(e) => setDraft((d) => ({ ...d, source: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleApply();
                  }
                }}
                className="h-9 w-full min-w-0 text-xs"
              />
            </div>

            <div className="grid min-w-0 gap-1">
              <Label className="text-[11px] leading-none text-muted-foreground">Domain</Label>
              <div className="flex h-9 min-w-0 items-center rounded-md border border-input px-2.5">
                <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <Input
                  value={draft.domain}
                  placeholder="example.com"
                  onChange={(e) => setDraft((d) => ({ ...d, domain: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleApply();
                    }
                  }}
                  className="ml-2 h-full min-w-0 flex-1 border-0 bg-transparent p-0 text-xs shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
            </div>

            <div className="grid min-w-0 gap-1">
              <Label className="text-[11px] leading-none text-muted-foreground">Status</Label>
              <Select
                value={draft.is_resolved}
                onValueChange={(v) =>
                  setDraft((d) => ({ ...d, is_resolved: v as Draft["is_resolved"] }))
                }
              >
                <SelectTrigger className="h-9 w-full min-w-0 text-xs">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="false">Unresolved</SelectItem>
                  <SelectItem value="true">Resolved</SelectItem>
                  <SelectItem value="any">Any</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 px-3"
              onClick={handleReset}
            >
              Reset
            </Button>
            <Button type="button" size="sm" className="h-8 px-3" onClick={handleApply}>
              Apply
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
