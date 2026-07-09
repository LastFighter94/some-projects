import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProxy, type CreateProxyBody } from "@/entities/proxy/model/proxy.api";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";

export function useCreateProxyMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (body: CreateProxyBody) => createProxy(body),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["proxies"] });
      useNotifyStore.getState().show({
        type: "success",
        title: "Added",
        message: "Proxy added successfully",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Add failed",
        message: getErrorMessage(e),
      });
    },
  });
}
