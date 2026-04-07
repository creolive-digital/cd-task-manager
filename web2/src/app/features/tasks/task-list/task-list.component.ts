import { Component, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatMenuModule } from '@angular/material/menu';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TaskService } from '../../../core/services/task.service';
import { TaskItem, TaskFilters } from '../../../core/models';
import { NewTaskDialogComponent } from './new-task-dialog.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    FormsModule,
    MatToolbarModule,
    MatTableModule,
    MatChipsModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    MatDialogModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatMenuModule,
    MatTooltipModule
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  private taskService = inject(TaskService);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  allTasks = signal<TaskItem[]>([]);
  tasks = signal<TaskItem[]>([]);
  loading = signal(true);
  selectedStatus = signal('All');
  searchQuery = signal('');

  statuses = ['All', 'Todo', 'InProgress', 'Review', 'Done'];
  displayedColumns = ['title', 'priority', 'status', 'assignedTo', 'dueDate', 'actions'];

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(filters?: TaskFilters): void {
    this.loading.set(true);
    this.taskService.getAll(filters).subscribe({
      next: (tasks) => {
        this.allTasks.set(tasks);
        this.applyFilters();
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  applyFilters(): void {
    let filtered = this.allTasks();
    if (this.selectedStatus() !== 'All') {
      filtered = filtered.filter(t => t.status === this.selectedStatus());
    }
    if (this.searchQuery()) {
      const q = this.searchQuery().toLowerCase();
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q))
      );
    }
    this.tasks.set(filtered);
  }

  onStatusFilter(status: string): void {
    this.selectedStatus.set(status);
    this.applyFilters();
  }

  onSearch(query: string): void {
    this.searchQuery.set(query);
    this.applyFilters();
  }

  openNewTaskDialog(): void {
    const ref = this.dialog.open(NewTaskDialogComponent, { width: '500px' });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.taskService.create(result).subscribe({
          next: () => {
            this.snackBar.open('Task created!', 'Close', { duration: 3000 });
            this.loadTasks();
          },
          error: (err) => {
            this.snackBar.open(err?.error?.message || 'Failed to create task', 'Close', { duration: 3000 });
          }
        });
      }
    });
  }

  navigateToTask(task: TaskItem): void {
    this.router.navigate(['/tasks', task.id]);
  }

  deleteTask(task: TaskItem, event: Event): void {
    event.stopPropagation();
    if (confirm(`Delete task "${task.title}"?`)) {
      this.taskService.delete(task.id).subscribe({
        next: () => {
          this.snackBar.open('Task deleted', 'Close', { duration: 3000 });
          this.loadTasks();
        },
        error: () => this.snackBar.open('Failed to delete task', 'Close', { duration: 3000 })
      });
    }
  }

  getPriorityClass(priority: string): string {
    const map: Record<string, string> = {
      'Low': 'chip-low', 'Medium': 'chip-medium', 'High': 'chip-high', 'Critical': 'chip-critical'
    };
    return map[priority] || '';
  }

  getStatusClass(status: string): string {
    const map: Record<string, string> = {
      'Todo': 'chip-todo', 'InProgress': 'chip-inprogress', 'Review': 'chip-review', 'Done': 'chip-done'
    };
    return map[status] || '';
  }
}
