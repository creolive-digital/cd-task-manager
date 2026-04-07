import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatBadgeModule } from '@angular/material/badge';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TaskService } from '../../core/services/task.service';
import { TaskItem } from '../../core/models';

@Component({
  selector: 'app-kanban',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatBadgeModule,
    MatProgressSpinnerModule,
    MatTooltipModule
  ],
  templateUrl: './kanban.component.html',
  styleUrl: './kanban.component.scss'
})
export class KanbanComponent implements OnInit {
  private taskService = inject(TaskService);
  private router = inject(Router);

  tasks = signal<TaskItem[]>([]);
  loading = signal(true);

  columns: { status: string; label: string; color: string; icon: string }[] = [
    { status: 'Todo', label: 'To Do', color: '#1565c0', icon: 'radio_button_unchecked' },
    { status: 'InProgress', label: 'In Progress', color: '#e65100', icon: 'pending' },
    { status: 'Review', label: 'Review', color: '#6a1b9a', icon: 'rate_review' },
    { status: 'Done', label: 'Done', color: '#2e7d32', icon: 'check_circle' }
  ];

  ngOnInit(): void {
    this.taskService.getAll().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  getTasksByStatus(status: string): TaskItem[] {
    return this.tasks().filter(t => t.status === status);
  }

  navigateToTask(task: TaskItem): void {
    this.router.navigate(['/tasks', task.id]);
  }

  getPriorityClass(priority: string): string {
    const map: Record<string, string> = {
      'Low': 'chip-low', 'Medium': 'chip-medium', 'High': 'chip-high', 'Critical': 'chip-critical'
    };
    return map[priority] || '';
  }

  isOverdue(dueDate?: string): boolean {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date();
  }

  getInitials(name?: string): string {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }
}
