import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adjustApiBudget, type AdjustApiBudgetBody } from "@/entities/api-usage";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";
import { API_USAGE_QUERY_ROOT } from "./queries";

export function useAdjustApiBudgetMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (body: AdjustApiBudgetBody) => adjustApiBudget(body),
    onSuccess: async (_data, variables) => {
      await qc.invalidateQueries({ queryKey: API_USAGE_QUERY_ROOT });
      const sign = variables.delta > 0 ? "+" : "";
      const direction = variables.delta < 0 ? "freed up" : "consumed";
      useNotifyStore.getState().show({
        type: "success",
        title: "Usage adjusted",
        message: `${variables.filter_name}: ${sign}${variables.delta} (${direction} budget)`,
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Adjust failed",
        message: getErrorMessage(e),
      });
    },
  });
}
