import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateFilterLimit, type UpdateFilterLimitBody } from "@/entities/filter-limits";
import { ApiError } from "@/shared/api/api-error";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";
import { CHANGE_REQUESTS_QUERY_ROOT } from "@/features/change-requests-admin/model/queries";
import { FILTER_LIMITS_QUERY_KEY } from "./queries";

export type UpdateFilterLimitVars = {
  filter: string;
  body: UpdateFilterLimitBody;
};

function mapUpdateError(e: unknown): string {
  if (e instanceof ApiError) {
    if (e.status === 409) {
      return "There is already a pending request for this filter";
    }
    if (e.status === 403) {
      return "Only super_admin can change limits";
    }
    if (e.status === 400) {
      return e.message || "Invalid daily limit";
    }
  }
  return getErrorMessage(e);
}

export function useUpdateFilterLimitMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ filter, body }: UpdateFilterLimitVars) => updateFilterLimit(filter, body),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: FILTER_LIMITS_QUERY_KEY });
      void qc.invalidateQueries({ queryKey: CHANGE_REQUESTS_QUERY_ROOT });
      useNotifyStore.getState().show({
        type: "success",
        title: "Change request created",
        message: "Awaiting approval from another admin",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Couldn't submit limit change",
        message: mapUpdateError(e),
      });
    },
  });
}
