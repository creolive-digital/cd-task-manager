import { Component, inject, OnInit, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TaskFacade } from '../../core/state/task.facade';
import { TaskItem } from '../../core/domain';
import { getPriorityClass, getInitials, isOverdue } from '../../shared/utils/style.utils';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [
    CommonModule, DatePipe, MatCardModule, MatChipsModule, MatIconModule,
    MatButtonModule, MatBadgeModule, MatProgressSpinnerModule, MatTooltipModule
  ],
  templateUrl: './kanban.component.html',
  styleUrl: './kanban.component.scss'
})
export class KanbanComponent implements OnInit {
  private facade = inject(TaskFacade);
  private router = inject(Router);

  tasks = this.facade.tasks;
  loading = this.facade.loading;

  columns: { status: string; label: string; color: string; icon: string }[] = [
    { status: 'Todo', label: 'To Do', color: '#1565c0', icon: 'radio_button_unchecked' },
    { status: 'InProgress', label: 'In Progress', color: '#e65100', icon: 'pending' },
    { status: 'Review', label: 'Review', color: '#6a1b9a', icon: 'rate_review' },
    { status: 'Done', label: 'Done', color: '#2e7d32', icon: 'check_circle' }
  ];

  ngOnInit(): void {
    this.facade.loadAll();
  }

  getTasksByStatus(status: string): TaskItem[] {
    return this.tasks().filter(t => t.status === status);
  }

  navigateToTask(task: TaskItem): void {
    this.router.navigate(['/tasks', task.id]);
  }

  getPriorityClass = getPriorityClass;
  getInitials = getInitials;
  isOverdue = isOverdue;
}
