import { Injectable, signal, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { TaskApiService } from '../data/task-api.service';
import { TaskItem, TaskFilters } from '../domain';

@Injectable({ providedIn: 'root' })
export class TaskFacade {
  private api = inject(TaskApiService);

  tasks = signal<TaskItem[]>([]);
  loading = signal(false);
  currentTask = signal<TaskItem | null>(null);
  currentTaskLoading = signal(false);

  loadAll(filters?: TaskFilters): void {
    this.loading.set(true);
    this.api.getAll(filters).subscribe({
      next: tasks => { this.tasks.set(tasks); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  loadById(id: number): void {
    this.currentTaskLoading.set(true);
    this.api.getById(id).subscribe({
      next: task => { this.currentTask.set(task); this.currentTaskLoading.set(false); },
      error: () => this.currentTaskLoading.set(false)
    });
  }

  create(dto: Partial<TaskItem>): Observable<TaskItem> {
    return this.api.create(dto).pipe(tap(() => this.loadAll()));
  }

  update(id: number, dto: Partial<TaskItem>): Observable<TaskItem> {
    return this.api.update(id, dto);
  }

  updateStatus(id: number, status: string): Observable<TaskItem> {
    return this.api.updateStatus(id, status).pipe(
      tap(updated => this.currentTask.set(updated))
    );
  }

  delete(id: number): Observable<void> {
    return this.api.delete(id).pipe(tap(() => this.loadAll()));
  }
}
