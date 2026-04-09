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
import { MatDialogModule } from '@angular/material/dialog';
import { TaskFacade } from '../../../core/state/task.facade';
import { getPriorityClass, getStatusClass } from '../../../shared/utils/style.utils';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [
    CommonModule, DatePipe, FormsModule, MatCardModule, MatButtonModule,
    MatButtonToggleModule, MatChipsModule, MatIconModule, MatDividerModule,
    MatProgressSpinnerModule, MatSnackBarModule, MatDialogModule
  ],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.scss'
})
export class TaskDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private facade = inject(TaskFacade);
  private snackBar = inject(MatSnackBar);

  task = this.facade.currentTask;
  loading = this.facade.currentTaskLoading;
  updatingStatus = signal(false);
  statuses = ['Todo', 'InProgress', 'Review', 'Done'];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.facade.loadById(id);
  }

  onStatusChange(newStatus: string): void {
    const task = this.task();
    if (!task) return;
    this.updatingStatus.set(true);
    this.facade.updateStatus(task.id, newStatus).subscribe({
      next: () => { this.updatingStatus.set(false); this.snackBar.open('Status updated', 'Close', { duration: 2000 }); },
      error: () => { this.updatingStatus.set(false); this.snackBar.open('Failed to update status', 'Close', { duration: 3000 }); }
    });
  }

  deleteTask(): void {
    const task = this.task();
    if (!task) return;
    if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
      this.facade.delete(task.id).subscribe({
        next: () => { this.snackBar.open('Task deleted', 'Close', { duration: 3000 }); this.router.navigate(['/tasks']); },
        error: () => this.snackBar.open('Failed to delete task', 'Close', { duration: 3000 })
      });
    }
  }

  goBack(): void { this.router.navigate(['/tasks']); }

  getPriorityClass = getPriorityClass;
  getStatusClass = getStatusClass;
}
