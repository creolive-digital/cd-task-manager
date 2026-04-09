import { create } from 'zustand';
import { Notification } from '../domain';
import { notificationApi } from '../api/notification.api';

interface NotificationState {
  notifications: Notification[];
  loading: boolean;
  unreadCount: () => number;
  loadAll: () => Promise<void>;
  markAsRead: (id: number) => Promise<void>;
  markAllAsRead: () => Promise<void>;
}

export const useNotificationStore = create<NotificationState>((set, get) => ({
  notifications: [],
  loading: false,

  unreadCount: () => get().notifications.filter(n => !n.isRead).length,

  loadAll: async () => {
    set({ loading: true });
    try {
      const notifications = await notificationApi.getAll();
      set({ notifications, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  markAsRead: async (id) => {
    await notificationApi.markAsRead(id);
    set(state => ({
      notifications: state.notifications.map(n => n.id === id ? { ...n, isRead: true } : n),
    }));
  },

  markAllAsRead: async () => {
    await notificationApi.markAllAsRead();
    set(state => ({
      notifications: state.notifications.map(n => ({ ...n, isRead: true })),
    }));
  },
}));
