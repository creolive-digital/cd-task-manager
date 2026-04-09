import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { NotificationFacade } from '../../core/state/notification.facade';
import { Notification } from '../../core/domain';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [
    CommonModule, DatePipe, MatListModule, MatIconModule, MatButtonModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatDividerModule, MatChipsModule, MatCardModule
  ],
  templateUrl: './notifications.component.html',
  styleUrl: './notifications.component.scss'
})
export class NotificationsComponent implements OnInit {
  private facade = inject(NotificationFacade);
  private snackBar = inject(MatSnackBar);

  notifications = this.facade.notifications;
  loading = this.facade.loading;
  unreadCount = this.facade.unreadCount;

  ngOnInit(): void {
    this.facade.loadAll();
  }

  markAsRead(notification: Notification): void {
    if (notification.isRead) return;
    this.facade.markAsRead(notification.id);
  }

  markAllAsRead(): void {
    this.facade.markAllAsRead();
    this.snackBar.open('All notifications marked as read', 'Close', { duration: 2000 });
  }

  getNotificationIcon(type: string): string {
    const map: Record<string, string> = {
      task: 'task_alt', project: 'folder', comment: 'comment',
      mention: 'alternate_email', deadline: 'schedule'
    };
    return map[type?.toLowerCase()] ?? 'notifications';
  }
}
