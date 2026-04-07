import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TaskService } from '../../core/services/task.service';
import { TaskItem } from '../../core/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    MatCardModule,
    MatTableModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private taskService = inject(TaskService);
  private router = inject(Router);

  tasks = signal<TaskItem[]>([]);
  loading = signal(true);

  get totalTasks() { return this.tasks().length; }
  get inProgressTasks() { return this.tasks().filter(t => t.status === 'InProgress').length; }
  get doneTasks() { return this.tasks().filter(t => t.status === 'Done').length; }
  get overdueTasks() {
    const now = new Date();
    return this.tasks().filter(t => t.dueDate && new Date(t.dueDate) < now && t.status !== 'Done').length;
  }
  get recentTasks() { return this.tasks().slice(0, 5); }

  displayedColumns = ['title', 'priority', 'status', 'dueDate'];

  ngOnInit(): void {
    this.taskService.getAll().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  getPriorityClass(priority: string): string {
    const map: Record<string, string> = {
      'Low': 'chip-low',
      'Medium': 'chip-medium',
      'High': 'chip-high',
      'Critical': 'chip-critical'
    };
    return map[priority] || '';
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Todo': 'chip-todo',
      'InProgress': 'chip-inprogress',
      'Review': 'chip-review',
      'Done': 'chip-done'
    };
    return map[status] || '';
  }

  navigateToTask(task: TaskItem): void {
    this.router.navigate(['/tasks', task.id]);
  }
}
