import { useState, type FormEvent } from "react";

import {
  AHREFS_METRIC_KEYS,
  AHREFS_METRIC_LABELS,
  type AhrefsMetricKey,
} from "@/entities/ahrefs/model/types";
import { Button } from "@/shared/ui/kit/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/kit/dialog";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  domainCount: number;
  isSubmitting?: boolean;
  onSubmit: (metrics: AhrefsMetricKey[]) => void | Promise<void>;
};

export function AhrefsMetricsDialog({
  open,
  onOpenChange,
  domainCount,
  isSubmitting = false,
  onSubmit,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {open ? (
          <AhrefsMetricsDialogBody
            domainCount={domainCount}
            isSubmitting={isSubmitting}
            onCancel={() => onOpenChange(false)}
            onSubmit={onSubmit}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

type BodyProps = {
  domainCount: number;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: (metrics: AhrefsMetricKey[]) => void | Promise<void>;
};

function AhrefsMetricsDialogBody({ domainCount, isSubmitting, onCancel, onSubmit }: BodyProps) {
  const [selected, setSelected] = useState<Set<AhrefsMetricKey>>(() => new Set());

  const toggle = (key: AhrefsMetricKey) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const canSubmit = selected.size > 0 && domainCount > 0 && !isSubmitting;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    const metrics = AHREFS_METRIC_KEYS.filter((k) => selected.has(k));
    await onSubmit(metrics);
  };

  const description =
    domainCount === 1
      ? "Select Ahrefs metrics to fetch for the selected domain."
      : `Select Ahrefs metrics to fetch for ${domainCount} selected domains.`;

  return (
    <>
      <DialogHeader>
        <DialogTitle>Ahrefs metrics</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>

      <form className="grid gap-4" onSubmit={handleSubmit} noValidate>
        <div className="rounded-md border">
          {AHREFS_METRIC_KEYS.map((key) => (
            <label
              key={key}
              className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-muted text-sm border-b last:border-b-0"
            >
              <input
                type="checkbox"
                checked={selected.has(key)}
                onChange={() => toggle(key)}
                disabled={isSubmitting}
              />
              <span>{AHREFS_METRIC_LABELS[key]}</span>
            </label>
          ))}
        </div>

        <DialogFooter>
          <Button type="button" variant="outline" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={!canSubmit}>
            {isSubmitting ? "Fetching..." : "Fetch"}
          </Button>
        </DialogFooter>
      </form>
    </>
  );
}
