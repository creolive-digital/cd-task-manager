import { Notification } from '../domain';
import apiClient from './client';

export const notificationApi = {
  getAll: () =>
    apiClient.get<Notification[]>('/notifications').then(r => r.data),

  markAsRead: (id: number) =>
    apiClient.patch(`/notifications/${id}/read`).then(r => r.data),

  markAllAsRead: () =>
    apiClient.patch('/notifications/read-all').then(r => r.data),
};
