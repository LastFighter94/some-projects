import { useCallback, useEffect, useState } from "react";
import { Search } from "lucide-react";

import { UPLOAD_ITEM_STATUS_OPTIONS, type DomainUploadFile } from "@/entities/domain-upload";
import type {
  UploadItemsParams,
  UploadItemsParamsPatch,
} from "@/pages/upload-history-detail/lib/use-upload-items-params";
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

type Draft = {
  status: string;
  domain: string;
  file_id: string;
};

function paramsToDraft(params: UploadItemsParams): Draft {
  return {
    status: params.status ?? "",
    domain: params.domain ?? "",
    file_id: params.file_id != null ? String(params.file_id) : "",
  };
}

function draftToPatch(draft: Draft): UploadItemsParamsPatch {
  const fileId = draft.file_id ? Number(draft.file_id) : undefined;
  return {
    status: draft.status || undefined,
    domain: draft.domain.trim() || undefined,
    file_id: Number.isFinite(fileId) ? fileId : undefined,
  };
}

type Props = {
  params: UploadItemsParams;
  files: DomainUploadFile[];
  applyFilters: (patch: UploadItemsParamsPatch) => void;
  resetFilters: () => void;
};

export function UploadHistoryItemsFiltersBar({ params, files, applyFilters, resetFilters }: Props) {
  const [draft, setDraft] = useState<Draft>(() => paramsToDraft(params));

  useEffect(() => {
    setDraft(paramsToDraft(params));
  }, [params]);

  const handleApply = useCallback(() => {
    applyFilters(draftToPatch(draft));
  }, [draft, applyFilters]);

  const handleReset = useCallback(() => {
    setDraft({ status: "", domain: "", file_id: "" });
    resetFilters();
  }, [resetFilters]);

  return (
    <div className="grid min-w-0 grid-cols-1 gap-2.5 px-6 pb-3 md:grid-cols-2 lg:grid-cols-4">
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
            {UPLOAD_ITEM_STATUS_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
        <Label className="text-[11px] leading-none text-muted-foreground">File</Label>
        <Select
          value={draft.file_id || "any"}
          onValueChange={(v) => setDraft((d) => ({ ...d, file_id: v === "any" ? "" : v }))}
        >
          <SelectTrigger className="h-9 w-full min-w-0 text-xs">
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            {files.map((f) => (
              <SelectItem key={f.id} value={String(f.id)}>
                {f.original_filename}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-end justify-end gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="h-9 px-3"
          onClick={handleReset}
        >
          Reset
        </Button>
        <Button type="button" size="sm" className="h-9 px-3" onClick={handleApply}>
          Apply
        </Button>
      </div>
    </div>
  );
}
