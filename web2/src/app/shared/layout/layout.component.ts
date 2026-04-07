import { Component, inject, signal, ViewChild } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule,
    MatMenuModule,
    MatDividerModule
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
  private authService = inject(AuthService);
  private notificationService = inject(NotificationService);
  private router = inject(Router);

  @ViewChild('sidenav') sidenav!: MatSidenav;

  currentUser = this.authService.currentUser;
  unreadCount = signal(0);
  pageTitle = signal('Dashboard');

  navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/tasks', label: 'Tasks', icon: 'task_alt' },
    { path: '/kanban', label: 'Kanban', icon: 'view_kanban' },
    { path: '/projects', label: 'Projects', icon: 'folder' },
    { path: '/clients', label: 'Clients', icon: 'business' },
    { path: '/users', label: 'Users', icon: 'people' },
    { path: '/notifications', label: 'Notifications', icon: 'notifications' },
  ];

  constructor() {
    this.loadUnreadCount();
  }

  loadUnreadCount(): void {
    this.notificationService.getAll().subscribe({
      next: (notifications) => {
        this.unreadCount.set(notifications.filter(n => !n.isRead).length);
      },
      error: () => {}
    });
  }

  toggleSidenav(): void {
    this.sidenav?.toggle();
  }

  onNavClick(label: string): void {
    this.pageTitle.set(label);
  }

  logout(): void {
    this.authService.logout();
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }
}
