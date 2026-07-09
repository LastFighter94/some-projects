import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  approveChangeRequest,
  cancelChangeRequest,
  rejectChangeRequest,
  type DecisionBody,
} from "@/entities/change-requests";
import { ApiError } from "@/shared/api/api-error";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";
import { FILTER_LIMITS_QUERY_KEY } from "@/features/filter-limits-admin/model/queries";
import { CHANGE_REQUESTS_QUERY_ROOT } from "./queries";

type Vars = { id: number; body?: DecisionBody };

function invalidate(qc: ReturnType<typeof useQueryClient>) {
  void qc.invalidateQueries({ queryKey: CHANGE_REQUESTS_QUERY_ROOT });
  void qc.invalidateQueries({ queryKey: FILTER_LIMITS_QUERY_KEY });
}

function mapDecisionError(e: unknown, kind: "approve" | "reject" | "cancel"): string {
  if (e instanceof ApiError) {
    if (e.status === 403 && kind === "approve") {
      return "You can't approve your own request";
    }
    if (e.status === 403 && kind === "reject") {
      return "You can't reject your own request";
    }
    if (e.status === 409) {
      return "Request is no longer pending";
    }
    if (e.status === 500 && kind === "approve") {
      return "Failed to apply the change. The request is still pending — you can retry.";
    }
  }
  return getErrorMessage(e);
}

export function useApproveChangeRequestMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: Vars) => approveChangeRequest(id, body ?? {}),
    onSuccess: () => {
      invalidate(qc);
      useNotifyStore.getState().show({
        type: "success",
        title: "Approved",
        message: "Change applied",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Approve failed",
        message: mapDecisionError(e, "approve"),
      });
    },
  });
}

export function useRejectChangeRequestMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: Vars) => rejectChangeRequest(id, body ?? {}),
    onSuccess: () => {
      invalidate(qc);
      useNotifyStore.getState().show({
        type: "success",
        title: "Rejected",
        message: "Request rejected",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Reject failed",
        message: mapDecisionError(e, "reject"),
      });
    },
  });
}

export function useCancelChangeRequestMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, body }: Vars) => cancelChangeRequest(id, body ?? {}),
    onSuccess: () => {
      invalidate(qc);
      useNotifyStore.getState().show({
        type: "success",
        title: "Canceled",
        message: "Request canceled",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Cancel failed",
        message: mapDecisionError(e, "cancel"),
      });
    },
  });
}
