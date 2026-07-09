export type NotificationSettingsDto = {
  bot_token_set: boolean;
  alert_chat_id: number | null;
  daily_report_enabled: boolean;
  key_error_alerts_enabled: boolean;
  daily_report_hour_utc: number;
  updated_at: string;
};

export type UpdateNotificationSettingsBody = {
  bot_token?: string;
  alert_chat_id?: number;
  clear_alert_chat_id?: boolean;
  daily_report_enabled?: boolean;
  key_error_alerts_enabled?: boolean;
  daily_report_hour_utc?: number;
};
