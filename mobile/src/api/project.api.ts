import { Project } from '../domain';
import apiClient from './client';

export const projectApi = {
  getAll: () =>
    apiClient.get<Project[]>('/projects').then(r => r.data),

  getById: (id: number) =>
    apiClient.get<Project>(`/projects/${id}`).then(r => r.data),

  create: (dto: Partial<Project>) =>
    apiClient.post<Project>('/projects', dto).then(r => r.data),

  delete: (id: number) =>
    apiClient.delete(`/projects/${id}`).then(r => r.data),
};
