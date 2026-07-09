import { create } from "zustand";
import type {
  NotificationRule,
  NotificationTransition,
  NotificationsSettingsState,
  UserId,
} from "./types";

function makeRule(transition: NotificationTransition): NotificationRule {
  return {
    transition,
    enabled: false,
    recipients: [],
    recipientsSearch: "",
    telegramChatIds: [],
  };
}

type Actions = {
  // общий
  reset: () => void;

  setEnabled: (t: NotificationTransition, enabled: boolean) => void;

  setRecipientsSearch: (t: NotificationTransition, q: string) => void;

  toggleRecipient: (t: NotificationTransition, userId: UserId) => void;
  setRecipients: (t: NotificationTransition, userIds: UserId[]) => void;

  addChatId: (t: NotificationTransition, chatId?: string) => void;
  removeChatId: (t: NotificationTransition, index: number) => void;
  setChatId: (t: NotificationTransition, index: number, value: string) => void;
};

const initialState: NotificationsSettingsState = {
  rules: {
    monitoring_to_candidate: makeRule("monitoring_to_candidate"),
    candidate_to_purchased: makeRule("candidate_to_purchased"),
  },
};

export const useNotificationsSettingsStore = create<NotificationsSettingsState & Actions>(
  (set) => ({
    ...initialState,

    reset: () => set(initialState),

    setEnabled: (t, enabled) =>
      set((s) => ({
        rules: {
          ...s.rules,
          [t]: { ...s.rules[t], enabled },
        },
      })),

    setRecipientsSearch: (t, q) =>
      set((s) => ({
        rules: {
          ...s.rules,
          [t]: { ...s.rules[t], recipientsSearch: q },
        },
      })),

    toggleRecipient: (t, userId) =>
      set((s) => {
        const r = s.rules[t];
        const exists = r.recipients.includes(userId);
        const recipients = exists
          ? r.recipients.filter((x) => x !== userId)
          : [...r.recipients, userId];

        return {
          rules: {
            ...s.rules,
            [t]: { ...r, recipients },
          },
        };
      }),

    setRecipients: (t, userIds) =>
      set((s) => ({
        rules: {
          ...s.rules,
          [t]: { ...s.rules[t], recipients: userIds },
        },
      })),

    addChatId: (t, chatId = "") =>
      set((s) => {
        const r = s.rules[t];
        return {
          rules: {
            ...s.rules,
            [t]: { ...r, telegramChatIds: [...r.telegramChatIds, chatId] },
          },
        };
      }),

    removeChatId: (t, index) =>
      set((s) => {
        const r = s.rules[t];
        return {
          rules: {
            ...s.rules,
            [t]: { ...r, telegramChatIds: r.telegramChatIds.filter((_, i) => i !== index) },
          },
        };
      }),

    setChatId: (t, index, value) =>
      set((s) => {
        const r = s.rules[t];
        const next = r.telegramChatIds.slice();
        next[index] = value;
        return {
          rules: {
            ...s.rules,
            [t]: { ...r, telegramChatIds: next },
          },
        };
      }),
  }),
);
