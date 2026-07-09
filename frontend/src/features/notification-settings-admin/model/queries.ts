import { useQuery } from "@tanstack/react-query";
import { getNotificationSettings } from "@/entities/notification-settings";

export const NOTIFICATION_SETTINGS_QUERY_KEY = ["notification-settings"] as const;

export function useNotificationSettingsQuery() {
  return useQuery({
    queryKey: NOTIFICATION_SETTINGS_QUERY_KEY,
    queryFn: getNotificationSettings,
  });
}
