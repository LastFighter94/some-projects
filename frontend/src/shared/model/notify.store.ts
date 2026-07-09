import { create } from "zustand";

type NotifyType = "success" | "error";
type NotifyPayload = { message: string; title?: string; type?: NotifyType };

export type NotifyItem = {
  id: string;
  message: string;
  title?: string;
  type: NotifyType;
};

type NotifyState = {
  title?: string;
  message?: string;
  type?: NotifyType;
  notifications: NotifyItem[];

  show: (p: NotifyPayload) => void;
  remove: (id: string) => void;
  clear: () => void;
};

function nextNotifyId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export const useNotifyStore = create<NotifyState>((set) => ({
  title: undefined,
  message: undefined,
  type: undefined,
  notifications: [],

  show: ({ message, title, type = "success" }) =>
    set((state) => {
      const next: NotifyItem = { id: nextNotifyId(), message, title, type };
      return {
        title: next.title,
        message: next.message,
        type: next.type,
        notifications: [next, ...state.notifications],
      };
    }),

  remove: (id) =>
    set((state) => {
      const notifications = state.notifications.filter((item) => item.id !== id);
      const top = notifications[0];
      return {
        notifications,
        title: top?.title,
        message: top?.message,
        type: top?.type,
      };
    }),

  clear: () => set({ title: undefined, message: undefined, type: undefined, notifications: [] }),
}));
