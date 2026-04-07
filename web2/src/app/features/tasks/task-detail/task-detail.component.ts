import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { TaskService } from '../../../core/services/task.service';
import { TaskItem } from '../../../core/models';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [
    CommonModule,
    DatePipe,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatChipsModule,
    MatIconModule,
    MatDividerModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatDialogModule
  ],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss'
})
export class TaskDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  task = signal<TaskItem | null>(null);
  loading = signal(true);
  updatingStatus = signal(false);

  statuses = ['Todo', 'InProgress', 'Review', 'Done'];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.taskService.getById(id).subscribe({
      next: (task) => {
        this.task.set(task);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.snackBar.open('Task not found', 'Close', { duration: 3000 });
        this.router.navigate(['/tasks']);
      }
    });
  }

  onStatusChange(newStatus: string): void {
    const task = this.task();
    if (!task) return;
    this.updatingStatus.set(true);
    this.taskService.updateStatus(task.id, newStatus).subscribe({
      next: (updated) => {
        this.task.set(updated);
        this.updatingStatus.set(false);
        this.snackBar.open('Status updated', 'Close', { duration: 2000 });
      },
      error: () => {
        this.updatingStatus.set(false);
        this.snackBar.open('Failed to update status', 'Close', { duration: 3000 });
      }
    });
  }

  deleteTask(): void {
    const task = this.task();
    if (!task) return;
    if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
      this.taskService.delete(task.id).subscribe({
        next: () => {
          this.snackBar.open('Task deleted', 'Close', { duration: 3000 });
          this.router.navigate(['/tasks']);
        },
        error: () => this.snackBar.open('Failed to delete task', 'Close', { duration: 3000 })
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/tasks']);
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
