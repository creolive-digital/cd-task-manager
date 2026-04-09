import { Component, inject, OnInit, ViewChild, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { AuthFacade } from '../../core/state/auth.facade';
import { NotificationFacade } from '../../core/state/notification.facade';
import { getInitials } from '../utils/style.utils';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule, RouterOutlet, RouterLink, RouterLinkActive,
    MatSidenavModule, MatToolbarModule, MatListModule, MatIconModule,
    MatButtonModule, MatBadgeModule, MatMenuModule, MatDividerModule
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  private auth = inject(AuthFacade);
  protected notificationFacade = inject(NotificationFacade);

  @ViewChild('sidenav') sidenav!: MatSidenav;

  currentUser = this.auth.currentUser;
  unreadCount = this.notificationFacade.unreadCount;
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

  ngOnInit(): void {
    this.notificationFacade.loadAll();
  }

  toggleSidenav(): void { this.sidenav?.toggle(); }
  onNavClick(label: string): void { this.pageTitle.set(label); }
  logout(): void { this.auth.logout(); }
  getInitials = getInitials;
}
