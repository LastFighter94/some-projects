import { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, ChevronLeft, CopyIcon } from "lucide-react";

import { useDomainDetailsStore } from "@/entities/domain/model/domain-details.store";
import type { ManualTargetStatus } from "@/entities/domain/model/domain-status.api";
import {
  getAllowedManualStatusTargets,
  isMonitoringCheckableStatus,
  MANUAL_STATUS_LABELS,
  useChangeDomainStatusMutation,
  useDeleteDomainMutation,
  useTriggerMonitoringCheckMutation,
} from "@/features/domain-actions/model/mutations";
import { canEditDomains, canFetchAhrefs, useCurrentUser } from "@/entities/auth";
import { MetricsActionMenu } from "@/features/domain-actions/ui/metrics-action-menu";

import { ConfirmDialog } from "@/shared/ui/confirm-dialog/confirm-dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/ui/kit/alert-dialog";
import { Button } from "@/shared/ui/kit/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/kit/dropdown-menu";
import { StatusPill } from "@/shared/ui/status-pill/status-pill";

import type { DomainDetailsLocationState } from "@/shared/lib/domain-details-location";
import { copyToClipboard } from "@/shared/lib/copy-to-clipboard";

export function DomainCardHeader() {
  const navigate = useNavigate();
  const location = useLocation();

  const currentUser = useCurrentUser();
  const canEdit = canEditDomains(currentUser);

  const details = useDomainDetailsStore((s) => s.details);
  const selectedId = useDomainDetailsStore((s) => s.selectedId);

  const domain = details?.domain;
  const foundOnAuction = domain?.found_on_auction === true;
  const domainName = domain?.domain ?? "";
  const status = domain?.status;

  const deleteDomainMutation = useDeleteDomainMutation();
  const isDeleting = deleteDomainMutation.isPending;

  const monitoringCheckMutation = useTriggerMonitoringCheckMutation();
  const isMonitoringCheckPending = monitoringCheckMutation.isPending;
  const canRunMonitoringCheck = Boolean(selectedId) && isMonitoringCheckableStatus(status);

  const changeStatusMutation = useChangeDomainStatusMutation();
  const isChangingStatus = changeStatusMutation.isPending;

  const allowedTargets = useMemo(() => getAllowedManualStatusTargets(status), [status]);

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [blacklistOpen, setBlacklistOpen] = useState(false);

  const fromApp = (location.state as DomainDetailsLocationState | null)?.fromApp === true;

  const onBack = () => {
    if (fromApp) {
      navigate(-1);
    } else {
      navigate("/search");
    }
  };

  const applyStatusChange = async (target: ManualTargetStatus) => {
    if (!selectedId) return;
    await changeStatusMutation.mutateAsync({ domainId: selectedId, target_status: target });
  };

  const handleStatusItemClick = (target: ManualTargetStatus) => {
    if (target === "blacklist") {
      setBlacklistOpen(true);
      return;
    }
    void applyStatusChange(target);
  };

  const statusItemLabel = (target: ManualTargetStatus): string => {
    if (target === "filtering" && status === "filtering") return "Restart filtering";
    return MANUAL_STATUS_LABELS[target];
  };

  return (
    <div className="sticky top-0 z-10 mb-[9px] border-b bg-background py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Button variant="pagination" size="sm" onClick={onBack} aria-label="Back">
            <ChevronLeft />
            Back
          </Button>

          <div className="min-w-0 truncate text-lg font-semibold" title={domainName}>
            {domainName || "—"}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            className="shrink-0"
            aria-label="Copy domain name"
            disabled={!domainName}
            onClick={() => copyToClipboard(domainName)}
          >
            <CopyIcon />
          </Button>

          {foundOnAuction ? (
            <span
              className="shrink-0 rounded-md border border-emerald-500/40 bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-800 dark:text-emerald-300"
              title="Domain has active auction listings"
            >
              Found on auction
            </span>
          ) : null}

          {status ? <StatusPill value={status} /> : null}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {canEdit && allowedTargets.length > 0 && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" disabled={!selectedId || isChangingStatus}>
                  {isChangingStatus ? "Changing..." : "Change status"}
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {allowedTargets.map((target) => (
                  <DropdownMenuItem
                    key={target}
                    variant={target === "blacklist" ? "destructive" : undefined}
                    onSelect={() => handleStatusItemClick(target)}
                  >
                    {statusItemLabel(target)}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}

          {(canEdit && canRunMonitoringCheck) || canFetchAhrefs(currentUser) ? (
            <MetricsActionMenu
              canRunCommon={canEdit && canRunMonitoringCheck}
              onRunCommon={() => {
                if (!selectedId) return;
                void monitoringCheckMutation.mutateAsync({ domainId: selectedId });
              }}
              commonPending={isMonitoringCheckPending}
              commonDisabled={!selectedId}
              canRunAhrefs={canFetchAhrefs(currentUser)}
              getAhrefsDomainIds={() => (selectedId ? [selectedId] : [])}
              ahrefsDisabled={!selectedId}
              triggerDisabled={!selectedId}
            />
          ) : null}

          {canEdit ? (
            <ConfirmDialog
              open={deleteOpen}
              onOpenChange={setDeleteOpen}
              triggerLabel="Delete"
              triggerVariant="destructive"
              triggerDisabled={!details}
              header="Delete domain?"
              description={
                <>
                  Domain <span className="font-medium">{domainName || "—"}</span> will be deleted
                  with related data (metrics, history, filter results, pipeline state).
                </>
              }
              cancelAction="Cancel"
              submitAction={isDeleting ? "Deleting..." : "Delete"}
              isSubmitting={isDeleting}
              onSubmit={async () => {
                if (!selectedId) return;
                await deleteDomainMutation.mutateAsync({ domainId: selectedId });
                if (fromApp) {
                  navigate(-1);
                } else {
                  navigate("/search");
                }
              }}
            />
          ) : null}
        </div>
      </div>

      <AlertDialog open={blacklistOpen} onOpenChange={setBlacklistOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Move to blacklist?</AlertDialogTitle>
            <AlertDialogDescription>
              Domain <span className="font-medium">{domainName || "—"}</span> will be excluded from
              further automated processing until manually returned to a user status.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isChangingStatus}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              disabled={isChangingStatus}
              onClick={async (e) => {
                e.preventDefault();
                await applyStatusChange("blacklist");
                setBlacklistOpen(false);
              }}
            >
              {isChangingStatus ? "Submitting..." : "To blacklist"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
