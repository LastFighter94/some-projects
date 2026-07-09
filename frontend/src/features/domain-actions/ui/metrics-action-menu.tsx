import { useCallback, useState } from "react";
import { ChevronDown } from "lucide-react";

import type { AhrefsMetricKey } from "@/entities/ahrefs/model/types";
import { useAhrefsFetchMutation } from "@/features/domain-actions/model/mutations";
import { AhrefsMetricsDialog } from "@/features/domain-actions/ui/ahrefs-metrics-dialog";
import { Button } from "@/shared/ui/kit/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/kit/dropdown-menu";

type MetricsActionMenuProps = {
  canRunCommon: boolean;
  onRunCommon: () => void;
  commonPending?: boolean;
  commonLabel?: string;
  commonDisabled?: boolean;

  canRunAhrefs: boolean;
  getAhrefsDomainIds: () => number[];
  ahrefsDisabled?: boolean;

  onAhrefsSettled?: () => void;

  triggerLabel?: string;
  triggerDisabled?: boolean;
};

export function MetricsActionMenu({
  canRunCommon,
  onRunCommon,
  commonPending = false,
  commonLabel = "Common metrics",
  commonDisabled = false,
  canRunAhrefs,
  getAhrefsDomainIds,
  ahrefsDisabled = false,
  onAhrefsSettled,
  triggerLabel = "Check now",
  triggerDisabled = false,
}: MetricsActionMenuProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogDomainIds, setDialogDomainIds] = useState<number[]>([]);

  const ahrefsMutation = useAhrefsFetchMutation();
  const ahrefsPending = ahrefsMutation.isPending;

  const handleAhrefsClick = useCallback(() => {
    const ids = getAhrefsDomainIds();
    if (ids.length === 0) return;
    setDialogDomainIds(ids);
    setDialogOpen(true);
  }, [getAhrefsDomainIds]);

  const handleAhrefsSubmit = useCallback(
    async (metrics: AhrefsMetricKey[]) => {
      if (dialogDomainIds.length === 0) return;
      try {
        await ahrefsMutation.mutateAsync({ domainIds: dialogDomainIds, metrics });
        setDialogOpen(false);
        onAhrefsSettled?.();
      } catch {
        // toast is shown from onError; keep dialog open so user can retry
      }
    },
    [ahrefsMutation, dialogDomainIds, onAhrefsSettled],
  );

  if (!canRunCommon && !canRunAhrefs) {
    return null;
  }

  const triggerBusy = commonPending || ahrefsPending;

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-9"
            disabled={triggerDisabled || triggerBusy}
          >
            {triggerBusy ? "Running..." : triggerLabel}
            <ChevronDown />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {canRunCommon ? (
            <DropdownMenuItem
              disabled={commonDisabled || commonPending}
              onSelect={() => onRunCommon()}
            >
              {commonLabel}
            </DropdownMenuItem>
          ) : null}
          {canRunAhrefs ? (
            <DropdownMenuItem
              disabled={ahrefsDisabled || ahrefsPending}
              onSelect={() => handleAhrefsClick()}
            >
              Ahrefs
            </DropdownMenuItem>
          ) : null}
        </DropdownMenuContent>
      </DropdownMenu>

      <AhrefsMetricsDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!ahrefsPending) setDialogOpen(open);
        }}
        domainCount={dialogDomainIds.length}
        isSubmitting={ahrefsPending}
        onSubmit={handleAhrefsSubmit}
      />
    </>
  );
}
