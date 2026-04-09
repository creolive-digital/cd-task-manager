import { Injectable, signal, computed, inject } from '@angular/core';
import { NotificationApiService } from '../data/notification-api.service';
import { Notification } from '../domain';

@Injectable({ providedIn: 'root' })
export class NotificationFacade {
  private api = inject(NotificationApiService);

  notifications = signal<Notification[]>([]);
  loading = signal(false);
  unreadCount = computed(() => this.notifications().filter(n => !n.isRead).length);

  loadAll(): void {
    this.loading.set(true);
    this.api.getAll().subscribe({
      next: notifications => {
        this.notifications.set(
          notifications.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        );
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  markAsRead(id: number): void {
    this.api.markAsRead(id).subscribe({
      next: () => this.notifications.update(list =>
        list.map(n => n.id === id ? { ...n, isRead: true } : n)
      )
    });
  }

  markAllAsRead(): void {
    this.api.markAllAsRead().subscribe({
      next: () => this.notifications.update(list =>
        list.map(n => ({ ...n, isRead: true }))
      )
    });
  }
}
