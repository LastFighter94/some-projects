import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  updateNotificationSettings,
  type UpdateNotificationSettingsBody,
} from "@/entities/notification-settings";
import { getErrorMessage } from "@/shared/lib/get-error-message";
import { useNotifyStore } from "@/shared/model/notify.store";
import { NOTIFICATION_SETTINGS_QUERY_KEY } from "./queries";

export function useUpdateNotificationSettingsMutation() {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: (body: UpdateNotificationSettingsBody) => updateNotificationSettings(body),
    onSuccess: async (data) => {
      qc.setQueryData(NOTIFICATION_SETTINGS_QUERY_KEY, data);
      await qc.invalidateQueries({ queryKey: NOTIFICATION_SETTINGS_QUERY_KEY });
      useNotifyStore.getState().show({
        type: "success",
        title: "Saved",
        message: "Notification settings updated",
      });
    },
    onError: (e) => {
      useNotifyStore.getState().show({
        type: "error",
        title: "Save failed",
        message: getErrorMessage(e),
      });
    },
  });
}
