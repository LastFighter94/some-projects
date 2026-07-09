export type UserId = string;

export type NotificationTransition = "monitoring_to_candidate" | "candidate_to_purchased";

export type NotificationRule = {
  transition: NotificationTransition;

  // свитч справа в заголовке блока
  enabled: boolean;

  // “Кто будет получать уведомление”
  recipients: UserId[]; // выбранные usernames/id
  recipientsSearch: string; // поиск внутри списка

  // “Telegram chatID…”
  telegramChatIds: string[];
};

export type NotificationsSettingsState = {
  rules: Record<NotificationTransition, NotificationRule>;
};
