import { Injectable, signal, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ProjectApiService } from '../data/project-api.service';
import { Project } from '../domain';

@Injectable({ providedIn: 'root' })
export class ProjectFacade {
  private api = inject(ProjectApiService);

  projects = signal<Project[]>([]);
  loading = signal(false);

  loadAll(): void {
    this.loading.set(true);
    this.api.getAll().subscribe({
      next: projects => { this.projects.set(projects); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  create(dto: Partial<Project>): Observable<Project> {
    return this.api.create(dto).pipe(tap(() => this.loadAll()));
  }

  delete(id: number): Observable<void> {
    return this.api.delete(id).pipe(tap(() => this.loadAll()));
  }
}
