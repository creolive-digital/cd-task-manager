import { Component, inject, OnInit, computed } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TaskFacade } from '../../core/state/task.facade';
import { TaskItem } from '../../core/domain';
import { getPriorityClass, getStatusClass } from '../../shared/utils/style.utils';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule, DatePipe, MatCardModule, MatTableModule,
    MatChipsModule, MatIconModule, MatButtonModule, MatProgressSpinnerModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  private facade = inject(TaskFacade);
  private router = inject(Router);

  tasks = this.facade.tasks;
  loading = this.facade.loading;

  get totalTasks() { return this.tasks().length; }
  get inProgressTasks() { return this.tasks().filter(t => t.status === 'InProgress').length; }
  get doneTasks() { return this.tasks().filter(t => t.status === 'Done').length; }
  get overdueTasks() {
    const now = new Date();
    return this.tasks().filter(t => t.dueDate && new Date(t.dueDate) < now && t.status !== 'Done').length;
  }
  recentTasks = computed(() => this.tasks().slice(0, 5));

  displayedColumns = ['title', 'priority', 'status', 'dueDate'];

  ngOnInit(): void {
    this.facade.loadAll();
  }

  getPriorityClass = getPriorityClass;
  getStatusClass = getStatusClass;

  navigateToTask(task: TaskItem): void {
    this.router.navigate(['/tasks', task.id]);
  }
}
