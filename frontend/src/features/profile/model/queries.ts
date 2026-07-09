import { useMutation } from "@tanstack/react-query";
import { patchMe, useSessionStore, type MePatch } from "@/entities/auth";
import { useNotifyStore } from "@/shared/model/notify.store";
import { getErrorMessage } from "@/shared/lib/get-error-message";

export function useUpdateMeMutation() {
  return useMutation({
    mutationFn: (payload: MePatch) => patchMe(payload),
    onSuccess: (user) => {
      useSessionStore.getState().setUser(user);
      useNotifyStore.getState().show({
        type: "success",
        title: "Profile updated",
        message: "",
      });
    },
    onError: (error) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Failed to update profile",
        message: getErrorMessage(error),
      });
    },
  });
}
