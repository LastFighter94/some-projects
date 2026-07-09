import { useCallback, useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Search } from "lucide-react";

import { isSuperAdmin, useCurrentUser } from "@/entities/auth";
import { UPLOAD_STATUS_OPTIONS } from "@/entities/domain-upload";
import {
  DATE_PRESET_LABELS,
  detectPreset,
  fromDateTimeLocalValue,
  rangeForPreset,
  toDateTimeLocalValue,
  type DateRangePreset,
} from "@/pages/check-errors/lib/date-range";
import type {
  UploadHistoryParams,
  UploadHistoryParamsPatch,
} from "@/pages/upload-history/lib/use-upload-history-params";
import { useTeamsQuery } from "@/features/teams";
import { useUsersQuery } from "@/features/users/model/queries";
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
  date_from: string | undefined;
  date_to: string | undefined;
  status: string;
  filename: string;
  user_id: string;
  team_id: string;
};

const PRESETS: DateRangePreset[] = ["1h", "24h", "7d", "30d", "custom"];

function paramsToDraft(params: UploadHistoryParams): Draft {
  const preset = detectPreset(params.date_from, params.date_to);
  return {
    preset,
    date_from: params.date_from,
    date_to: params.date_to,
    status: params.status ?? "",
    filename: params.filename ?? "",
    user_id: params.user_id != null ? String(params.user_id) : "",
    team_id: params.team_id != null ? String(params.team_id) : "",
  };
}

function draftToPatch(draft: Draft): UploadHistoryParamsPatch {
  const userId = draft.user_id ? Number(draft.user_id) : undefined;
  const teamId = draft.team_id ? Number(draft.team_id) : undefined;
  return {
    date_from: draft.date_from,
    date_to: draft.date_to,
    status: draft.status || undefined,
    filename: draft.filename.trim() || undefined,
    user_id: Number.isFinite(userId) ? userId : undefined,
    team_id: Number.isFinite(teamId) ? teamId : undefined,
  };
}

type Props = {
  params: UploadHistoryParams;
  applyFilters: (patch: UploadHistoryParamsPatch) => void;
  resetFilters: () => void;
  collapsed: boolean;
  onToggleCollapsed: () => void;
};

export function UploadHistoryFiltersBar({
  params,
  applyFilters,
  resetFilters,
  collapsed,
  onToggleCollapsed,
}: Props) {
  const user = useCurrentUser();
  const isSuper = isSuperAdmin(user);

  const teamsQuery = useTeamsQuery({ enabled: isSuper });
  const usersQuery = useUsersQuery({}, { enabled: isSuper });

  const [draft, setDraft] = useState<Draft>(() => paramsToDraft(params));

  useEffect(() => {
    setDraft(paramsToDraft(params));
  }, [params]);

  const handlePreset = useCallback((preset: DateRangePreset) => {
    setDraft((d) => {
      if (preset === "custom") {
        return { ...d, preset, date_from: d.date_from, date_to: d.date_to };
      }
      const range = rangeForPreset(preset);
      return { ...d, preset, date_from: range.from, date_to: range.to };
    });
  }, []);

  const handleApply = useCallback(() => {
    applyFilters(draftToPatch(draft));
  }, [draft, applyFilters]);

  const handleReset = useCallback(() => {
    setDraft(paramsToDraft({ page: 1 }));
    resetFilters();
  }, [resetFilters]);

  return (
    <section className="rounded-2xl border border-black/15 bg-card">
      <div
        className={cn(
          "flex items-center justify-between gap-2 px-3 py-2",
          !collapsed && "border-b border-black/10",
        )}
      >
        <h2 className="text-sm font-medium">Filters</h2>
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
        <div className="space-y-3 px-3 py-3">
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
                  value={toDateTimeLocalValue(draft.date_from)}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      date_from: fromDateTimeLocalValue(e.target.value),
                    }))
                  }
                  className="h-9 text-xs"
                />
              </div>
              <div className="grid gap-1">
                <Label className="text-[11px] leading-none text-muted-foreground">To</Label>
                <Input
                  type="datetime-local"
                  value={toDateTimeLocalValue(draft.date_to)}
                  onChange={(e) =>
                    setDraft((d) => ({
                      ...d,
                      date_to: fromDateTimeLocalValue(e.target.value),
                    }))
                  }
                  className="h-9 text-xs"
                />
              </div>
            </div>
          ) : null}

          <div className="grid min-w-0 grid-cols-1 gap-2.5 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            <div className="grid min-w-0 gap-1">
              <Label className="text-[11px] leading-none text-muted-foreground">Status</Label>
              <Select
                value={draft.status || "any"}
                onValueChange={(v) => setDraft((d) => ({ ...d, status: v === "any" ? "" : v }))}
              >
                <SelectTrigger className="h-9 w-full min-w-0 text-xs">
                  <SelectValue placeholder="Any" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any</SelectItem>
                  {UPLOAD_STATUS_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid min-w-0 gap-1">
              <Label className="text-[11px] leading-none text-muted-foreground">Filename</Label>
              <div className="flex h-9 min-w-0 items-center rounded-md border border-input px-2.5">
                <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <Input
                  value={draft.filename}
                  placeholder="batch_2026-05-07.csv"
                  onChange={(e) => setDraft((d) => ({ ...d, filename: e.target.value }))}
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

            {isSuper ? (
              <>
                <div className="grid min-w-0 gap-1">
                  <Label className="text-[11px] leading-none text-muted-foreground">User</Label>
                  <Select
                    value={draft.user_id || "any"}
                    onValueChange={(v) =>
                      setDraft((d) => ({ ...d, user_id: v === "any" ? "" : v }))
                    }
                  >
                    <SelectTrigger className="h-9 w-full min-w-0 text-xs">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      {(usersQuery.data ?? []).map((u) => (
                        <SelectItem key={u.id} value={String(u.id)}>
                          {u.email}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid min-w-0 gap-1">
                  <Label className="text-[11px] leading-none text-muted-foreground">Team</Label>
                  <Select
                    value={draft.team_id || "any"}
                    onValueChange={(v) =>
                      setDraft((d) => ({ ...d, team_id: v === "any" ? "" : v }))
                    }
                  >
                    <SelectTrigger className="h-9 w-full min-w-0 text-xs">
                      <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="any">Any</SelectItem>
                      {(teamsQuery.data ?? []).map((t) => (
                        <SelectItem key={t.id} value={String(t.id)}>
                          {t.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            ) : null}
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
