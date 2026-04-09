import { Component, inject, OnInit, signal, computed } from '@angular/core';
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
import { TaskFacade } from '../../../core/state/task.facade';
import { TaskItem } from '../../../core/domain';
import { NewTaskDialogComponent } from './new-task-dialog.component';
import { getPriorityClass, getStatusClass } from '../../../shared/utils/style.utils';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    CommonModule, DatePipe, FormsModule, MatToolbarModule, MatTableModule,
    MatChipsModule, MatIconModule, MatButtonModule, MatInputModule,
    MatFormFieldModule, MatDialogModule, MatProgressSpinnerModule,
    MatSnackBarModule, MatMenuModule, MatTooltipModule
  ],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.scss'
})
export class TaskListComponent implements OnInit {
  private facade = inject(TaskFacade);
  private router = inject(Router);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  loading = this.facade.loading;
  selectedStatus = signal('All');
  searchQuery = signal('');

  tasks = computed(() => {
    let list = this.facade.tasks();
    if (this.selectedStatus() !== 'All') list = list.filter(t => t.status === this.selectedStatus());
    const q = this.searchQuery().toLowerCase();
    if (q) list = list.filter(t => t.title.toLowerCase().includes(q) || t.description?.toLowerCase().includes(q));
    return list;
  });

  statuses = ['All', 'Todo', 'InProgress', 'Review', 'Done'];
  displayedColumns = ['title', 'priority', 'status', 'assignedTo', 'dueDate', 'actions'];

  ngOnInit(): void {
    this.facade.loadAll();
  }

  onStatusFilter(status: string): void { this.selectedStatus.set(status); }
  onSearch(query: string): void { this.searchQuery.set(query); }

  openNewTaskDialog(): void {
    const ref = this.dialog.open(NewTaskDialogComponent, { width: '500px' });
    ref.afterClosed().subscribe(result => {
      if (result) {
        this.facade.create(result).subscribe({
          next: () => this.snackBar.open('Task created!', 'Close', { duration: 3000 }),
          error: err => this.snackBar.open(err?.error?.message || 'Failed to create task', 'Close', { duration: 3000 })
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
      this.facade.delete(task.id).subscribe({
        next: () => this.snackBar.open('Task deleted', 'Close', { duration: 3000 }),
        error: () => this.snackBar.open('Failed to delete task', 'Close', { duration: 3000 })
      });
    }
  }

  getPriorityClass = getPriorityClass;
  getStatusClass = getStatusClass;
}
