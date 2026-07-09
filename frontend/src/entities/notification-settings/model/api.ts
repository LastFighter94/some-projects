import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api";
import type { NotificationSettingsDto, UpdateNotificationSettingsBody } from "./types";

type NotificationSettingsResponse = ApiEnvelope<NotificationSettingsDto>;

const ENDPOINT = "/api/v1/admin/notification-settings";

export async function getNotificationSettings(): Promise<NotificationSettingsDto> {
  const { data } = await http.get<NotificationSettingsResponse>(ENDPOINT);
  return assertSuccess(data);
}

export async function updateNotificationSettings(
  body: UpdateNotificationSettingsBody,
): Promise<NotificationSettingsDto> {
  const { data } = await http.put<NotificationSettingsResponse>(ENDPOINT, body);
  return assertSuccess(data);
}
