import { TaskItem, TaskFilters } from '../domain';
import apiClient from './client';

export const taskApi = {
  getAll: (filters?: TaskFilters) =>
    apiClient.get<TaskItem[]>('/tasks', { params: filters }).then(r => r.data),

  getById: (id: number) =>
    apiClient.get<TaskItem>(`/tasks/${id}`).then(r => r.data),

  create: (dto: Partial<TaskItem>) =>
    apiClient.post<TaskItem>('/tasks', dto).then(r => r.data),

  updateStatus: (id: number, status: string) =>
    apiClient.patch<TaskItem>(`/tasks/${id}/status`, { status }).then(r => r.data),

  update: (id: number, dto: Partial<TaskItem>) =>
    apiClient.put<TaskItem>(`/tasks/${id}`, dto).then(r => r.data),

  delete: (id: number) =>
    apiClient.delete(`/tasks/${id}`).then(r => r.data),
};
