import { useCallback, useState } from "react";
import { Search } from "lucide-react";

import type { DomainStatus } from "@/entities/domain/model/types";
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

import type { DbIntersectionsFilters } from "../lib/upload-db-intersections-types";
import { DEFAULT_DB_INTERSECTIONS_FILTERS } from "../lib/upload-db-intersections-types";

const DOMAIN_STATUS_LABELS: Record<DomainStatus, string> = {
  new: "New",
  filtering: "Filtering",
  monitoring: "Monitoring",
  redemption_period: "Redemption",
  pending_delete: "Pending delete",
  free: "Free",
  server_hold: "Server hold",
  candidate: "Candidate",
  purchased: "Purchased",
  blacklist: "Blacklist",
};

type Props = {
  onApply: (filters: DbIntersectionsFilters) => void;
  onReset: () => void;
};

export function UploadDbIntersectionsFiltersBar({ onApply, onReset }: Props) {
  const [draft, setDraft] = useState<DbIntersectionsFilters>(DEFAULT_DB_INTERSECTIONS_FILTERS);

  const handleApply = useCallback(() => {
    onApply(draft);
  }, [draft, onApply]);

  const handleReset = useCallback(() => {
    setDraft(DEFAULT_DB_INTERSECTIONS_FILTERS);
    onReset();
  }, [onReset]);

  return (
    <div className="grid min-w-0 grid-cols-1 gap-2.5 px-6 pb-3 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
      <div className="grid min-w-0 gap-1">
        <Label className="text-[11px] leading-none text-muted-foreground">Domain</Label>
        <div className="flex h-9 min-w-0 items-center rounded-md border border-input px-2.5">
          <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
          <Input
            value={draft.search}
            placeholder="example.com"
            onChange={(e) => setDraft((d) => ({ ...d, search: e.target.value }))}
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
          value={draft.status || "any"}
          onValueChange={(v) => setDraft((d) => ({ ...d, status: v === "any" ? "" : v }))}
        >
          <SelectTrigger className="h-9 w-full min-w-0 text-xs">
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            {(Object.keys(DOMAIN_STATUS_LABELS) as DomainStatus[]).map((s) => (
              <SelectItem key={s} value={s}>
                {DOMAIN_STATUS_LABELS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid min-w-0 gap-1">
        <Label className="text-[11px] leading-none text-muted-foreground">For Sale</Label>
        <Select
          value={draft.for_sale || "any"}
          onValueChange={(v) => setDraft((d) => ({ ...d, for_sale: v === "any" ? "" : v }))}
        >
          <SelectTrigger className="h-9 w-full min-w-0 text-xs">
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="true">Yes</SelectItem>
            <SelectItem value="false">No</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid min-w-0 gap-1">
        <Label className="text-[11px] leading-none text-muted-foreground">On Auction</Label>
        <Select
          value={draft.found_on_auction || "any"}
          onValueChange={(v) => setDraft((d) => ({ ...d, found_on_auction: v === "any" ? "" : v }))}
        >
          <SelectTrigger className="h-9 w-full min-w-0 text-xs">
            <SelectValue placeholder="Any" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any</SelectItem>
            <SelectItem value="true">Yes</SelectItem>
            <SelectItem value="false">No</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-end gap-2">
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
