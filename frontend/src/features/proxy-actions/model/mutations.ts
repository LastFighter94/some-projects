import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  checkProxies,
  deleteNotWorkingProxies,
  deleteProxy,
  updateProxy,
} from "@/entities/proxy/model/proxy.api";
import type { ProxiesListDataDto } from "@/entities/proxy/model/types";
import { ApiError } from "@/shared/api/api-error";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";

export function useToggleProxyEnabledMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id, enabled }: { id: number; enabled: boolean }) => updateProxy(id, { enabled }),
    onMutate: async (vars) => {
      await qc.cancelQueries({ queryKey: ["proxies", "list"] });

      const previous = qc.getQueriesData<ProxiesListDataDto>({
        queryKey: ["proxies", "list"],
      });

      qc.setQueriesData<ProxiesListDataDto>({ queryKey: ["proxies", "list"] }, (old) =>
        old
          ? {
              ...old,
              items: old.items.map((p) => (p.id === vars.id ? { ...p, enabled: vars.enabled } : p)),
            }
          : old,
      );

      return { previous };
    },
    onSuccess: (_, vars) => {
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: vars.enabled ? "Proxy enabled" : "Proxy disabled",
      });
    },
    onError: (e, _, context) => {
      if (context?.previous) {
        for (const [key, data] of context.previous) {
          qc.setQueryData(key, data);
        }
      }
      useNotifyStore.getState().show({
        type: "error",
        title: "Error",
        message: getErrorMessage(e),
      });
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["proxies"] });
    },
  });
}

export function useDeleteProxyMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: number }) => deleteProxy(id),
    onSuccess: async () => {
      await qc.invalidateQueries({ queryKey: ["proxies"] });
      useNotifyStore.getState().show({
        type: "success",
        title: "Deleted",
        message: "Proxy removed",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Delete failed",
        message: getErrorMessage(e),
      });
    },
  });
}

export function useCheckProxiesMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () => checkProxies(),
    onSuccess: async (data) => {
      await qc.invalidateQueries({ queryKey: ["proxies"] });
      useNotifyStore.getState().show({
        type: "success",
        title: "Check complete",
        message: `Total: ${data.total}, working: ${data.working}, not working: ${data.not_working}, errors: ${data.errors}`,
      });
    },
    onError: (e) => {
      if (e instanceof ApiError && e.status === 409) {
        useNotifyStore.getState().show({
          type: "success",
          title: "Check",
          message: getErrorMessage(e),
        });
        return;
      }
      useNotifyStore.getState().show({
        type: "error",
        title: "Check failed",
        message: getErrorMessage(e),
      });
    },
  });
}

export function useDeleteNotWorkingProxiesMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: () => deleteNotWorkingProxies(),
    onSuccess: async (data) => {
      await qc.invalidateQueries({ queryKey: ["proxies"] });
      useNotifyStore.getState().show({
        type: "success",
        title: "Deleted",
        message: `Non-working proxies removed: ${data.deleted}`,
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Delete failed",
        message: getErrorMessage(e),
      });
    },
  });
}
