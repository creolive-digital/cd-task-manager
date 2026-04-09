import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TaskItem, TaskFilters } from '../domain';

@Injectable({ providedIn: 'root' })
export class TaskApiService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/tasks`;

  getAll(filters?: TaskFilters): Observable<TaskItem[]> {
    let params = new HttpParams();
    if (filters) {
      if (filters.status) params = params.set('status', filters.status);
      if (filters.priority) params = params.set('priority', filters.priority);
      if (filters.projectId) params = params.set('projectId', filters.projectId.toString());
      if (filters.assignedToId) params = params.set('assignedToId', filters.assignedToId.toString());
      if (filters.search) params = params.set('search', filters.search);
    }
    return this.http.get<TaskItem[]>(this.baseUrl, { params });
  }

  getById(id: number): Observable<TaskItem> {
    return this.http.get<TaskItem>(`${this.baseUrl}/${id}`);
  }

  create(dto: Partial<TaskItem>): Observable<TaskItem> {
    return this.http.post<TaskItem>(this.baseUrl, dto);
  }

  update(id: number, dto: Partial<TaskItem>): Observable<TaskItem> {
    return this.http.put<TaskItem>(`${this.baseUrl}/${id}`, dto);
  }

  updateStatus(id: number, status: string): Observable<TaskItem> {
    return this.http.patch<TaskItem>(`${this.baseUrl}/${id}/status`, JSON.stringify(status), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}
