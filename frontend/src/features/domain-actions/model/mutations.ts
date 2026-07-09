import { useMutation } from "@tanstack/react-query";
import { postAhrefsFetch } from "@/entities/ahrefs/model/api";
import type { AhrefsMetricKey } from "@/entities/ahrefs/model/types";
import { bulkDeleteDomains } from "@/entities/domain/model/domain-bulk-delete.api";
import { resetDomains } from "@/entities/domain/model/domain-reset.api";
import {
  changeDomainStatus,
  type ManualTargetStatus,
} from "@/entities/domain/model/domain-status.api";
import { useDomainDetailsStore } from "@/entities/domain/model/domain-details.store";
import type { DomainStatus } from "@/entities/domain/model/types";
import { postMonitoringCheck } from "@/entities/monitoring/model/api";
import type { MonitoringCheckResultDto } from "@/entities/monitoring/model/types";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";

type DomainMutationArgs = {
  domainId: number;
};

export function useResetDomainStatusMutation() {
  return useMutation({
    mutationFn: ({ domainId }: DomainMutationArgs) =>
      resetDomains({
        domain_ids: [domainId],
        exclude: false,
      }),
    onSuccess: (result, { domainId }) => {
      useDomainDetailsStore.setState((state) => ({
        details:
          state.selectedId === domainId && state.details
            ? {
                ...state.details,
                domain: { ...state.details.domain, status: "new" },
              }
            : state.details,
      }));

      useNotifyStore.getState().show({
        type: "success",
        title: "Reset complete",
        message: `Reset: ${result.reset_count}, skipped: ${result.skipped_count}`,
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}

const MONITORING_CHECK_STATUSES = new Set<DomainStatus>([
  "monitoring",
  "redemption_period",
  "pending_delete",
  "free",
]);

export function isMonitoringCheckableStatus(status: string | undefined): boolean {
  return Boolean(status && MONITORING_CHECK_STATUSES.has(status as DomainStatus));
}

type AcceptedSkippedResult = {
  accepted: number;
  skipped: number;
  skipped_ids?: number[];
};

function acceptedSkippedMessage(result: AcceptedSkippedResult): string {
  const skippedIds = result.skipped_ids ?? [];
  const skippedPart =
    result.skipped > 0 && skippedIds.length > 0
      ? ` Skipped ids: ${skippedIds.join(", ")}.`
      : result.skipped > 0
        ? ` Skipped: ${result.skipped}.`
        : "";
  return `Accepted: ${result.accepted}, skipped: ${result.skipped}.${skippedPart}`;
}

function monitoringCheckSuccessMessage(result: MonitoringCheckResultDto): string {
  return acceptedSkippedMessage(result);
}

export function useTriggerMonitoringCheckMutation() {
  return useMutation({
    mutationFn: ({ domainId }: DomainMutationArgs) =>
      postMonitoringCheck({ domain_ids: [domainId] }),
    onSuccess: (result) => {
      useNotifyStore.getState().show({
        type: "success",
        title: "Checks queued",
        message: monitoringCheckSuccessMessage(result),
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}

export { MONITORING_CHECK_STATUSES };

export function useBulkMonitoringCheckMutation() {
  return useMutation({
    mutationFn: (domainIds: number[]) => postMonitoringCheck({ domain_ids: domainIds }),
    onSuccess: (result) => {
      useNotifyStore.getState().show({
        type: "success",
        title: "Checks queued",
        message: monitoringCheckSuccessMessage(result),
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}

type AhrefsFetchMutationArgs = {
  domainIds: number[];
  metrics: AhrefsMetricKey[];
};

export function useAhrefsFetchMutation() {
  return useMutation({
    mutationFn: ({ domainIds, metrics }: AhrefsFetchMutationArgs) =>
      postAhrefsFetch({ domain_ids: domainIds, metrics }),
    onSuccess: (result) => {
      useNotifyStore.getState().show({
        type: "success",
        title: "Ahrefs fetch queued",
        message: acceptedSkippedMessage(result),
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(error),
      });
    },
  });
}

export const USER_STATUSES = ["blacklist", "filtering", "monitoring"] as const;
export const SYSTEM_STATUSES = ["redemption_period", "pending_delete", "free"] as const;

export const MANUAL_STATUS_LABELS: Record<ManualTargetStatus, string> = {
  blacklist: "To blacklist",
  filtering: "To filtering",
  monitoring: "To monitoring",
};

export function getAllowedManualStatusTargets(
  current: DomainStatus | undefined,
): ManualTargetStatus[] {
  if (!current) return [];
  switch (current) {
    case "blacklist":
      return ["filtering", "monitoring"];
    case "monitoring":
      return ["blacklist", "filtering"];
    case "filtering":
      return ["blacklist", "filtering"];
    case "redemption_period":
    case "pending_delete":
    case "free":
      return ["monitoring", "filtering", "blacklist"];
    default:
      return ["monitoring", "filtering", "blacklist"];
  }
}

export function useChangeDomainStatusMutation() {
  return useMutation({
    mutationFn: ({
      domainId,
      target_status,
    }: {
      domainId: number;
      target_status: ManualTargetStatus;
    }) => changeDomainStatus(domainId, { target_status }),
    onSuccess: (result, { domainId }) => {
      useDomainDetailsStore.setState((state) => ({
        details:
          state.selectedId === domainId && state.details
            ? {
                ...state.details,
                domain: { ...state.details.domain, status: result.new_status },
              }
            : state.details,
      }));

      useNotifyStore.getState().show({
        type: "success",
        title: "Status changed",
        message: `${result.previous_status} → ${result.new_status}`,
      });

      void useDomainDetailsStore.getState().open(domainId);
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Failed to change status",
        message: getErrorMessage(error),
      });
    },
  });
}

export function useDeleteDomainMutation() {
  return useMutation({
    mutationFn: ({ domainId }: DomainMutationArgs) =>
      bulkDeleteDomains({
        domain_ids: [domainId],
        exclude: false,
      }),
    onSuccess: (result, { domainId }) => {
      useDomainDetailsStore.setState((state) => ({
        selectedId: state.selectedId === domainId ? null : state.selectedId,
        details: state.selectedId === domainId ? null : state.details,
      }));

      useNotifyStore.getState().show({
        type: "success",
        title: "Deleted",
        message: `Deleted domains: ${result.deleted_count}`,
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Delete error",
        message: getErrorMessage(error),
      });
    },
  });
}
