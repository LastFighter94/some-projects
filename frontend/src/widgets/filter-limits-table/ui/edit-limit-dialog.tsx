import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/kit/alert";
import { Button } from "@/shared/ui/kit/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/kit/dialog";
import { Input } from "@/shared/ui/kit/input";
import { Label } from "@/shared/ui/kit/label";
import { ApiError } from "@/shared/api/api-error";
import { useUpdateFilterLimitMutation } from "@/features/filter-limits-admin/model/mutations";
import type { FilterLimit } from "@/entities/filter-limits";
import { formatDailyLimit, prettyFilterName } from "../lib/format";

type Props = {
  filter: FilterLimit | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigateToApprovals?: () => void;
};

export function EditLimitDialog({ filter, open, onOpenChange, onNavigateToApprovals }: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        {open && filter ? (
          <EditLimitForm
            key={filter.filter_name}
            filter={filter}
            onClose={() => onOpenChange(false)}
            onNavigateToApprovals={onNavigateToApprovals}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

type FormProps = {
  filter: FilterLimit;
  onClose: () => void;
  onNavigateToApprovals?: () => void;
};

function EditLimitForm({ filter, onClose, onNavigateToApprovals }: FormProps) {
  const [value, setValue] = useState<string>(String(filter.daily_limit));
  const [conflict, setConflict] = useState<boolean>(false);

  const mutation = useUpdateFilterLimitMutation();

  const parsed = useMemo(() => {
    if (value.trim() === "") return null;
    const n = Number(value);
    if (!Number.isFinite(n) || !Number.isInteger(n) || n < 0) return null;
    return n;
  }, [value]);

  const isUnchanged = parsed !== null && parsed === filter.daily_limit;
  const canSubmit = parsed !== null && !isUnchanged && !mutation.isPending;

  const handleSubmit = () => {
    if (parsed === null) return;
    setConflict(false);
    mutation.mutate(
      { filter: filter.filter_name, body: { daily_limit: parsed } },
      {
        onSuccess: () => onClose(),
        onError: (e) => {
          if (e instanceof ApiError && e.status === 409) {
            setConflict(true);
          }
        },
      },
    );
  };

  return (
    <>
      <DialogHeader>
        <DialogTitle>Edit daily limit — {prettyFilterName(filter.filter_name)}</DialogTitle>
        <DialogDescription>
          Submits a change request that must be approved by another admin before it takes effect.
          Use <code className="px-1 rounded bg-muted">0</code> for «no limit».
        </DialogDescription>
      </DialogHeader>

      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <div className="text-xs text-muted-foreground">Current</div>
            <div className="font-medium">{formatDailyLimit(filter.daily_limit)}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Default (ENV)</div>
            <div className="font-medium">{formatDailyLimit(filter.default_limit)}</div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="daily_limit">New daily limit</Label>
          <Input
            id="daily_limit"
            type="number"
            min={0}
            step={1}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-invalid={value.trim() !== "" && parsed === null ? true : undefined}
            disabled={mutation.isPending}
          />
        </div>

        {parsed !== null && !isUnchanged ? (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">{formatDailyLimit(filter.daily_limit)}</span>
            <ArrowRight className="h-4 w-4 text-muted-foreground" />
            <span className="font-medium">{formatDailyLimit(parsed)}</span>
          </div>
        ) : null}

        {conflict ? (
          <Alert variant="destructive">
            <AlertTitle>Already pending</AlertTitle>
            <AlertDescription>
              There is already a pending request for this filter. Decide it first in Approvals.
              {onNavigateToApprovals ? (
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  className="px-0 h-auto"
                  onClick={() => {
                    onClose();
                    onNavigateToApprovals();
                  }}
                >
                  Open Approvals
                </Button>
              ) : null}
            </AlertDescription>
          </Alert>
        ) : null}
      </div>

      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onClose} disabled={mutation.isPending}>
          Cancel
        </Button>
        <Button type="button" onClick={handleSubmit} disabled={!canSubmit}>
          {mutation.isPending ? "Submitting..." : "Submit for approval"}
        </Button>
      </DialogFooter>
    </>
  );
}
