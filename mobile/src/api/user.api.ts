import { User, Team } from '../domain';
import apiClient from './client';

export const userApi = {
  getAll: () =>
    apiClient.get<User[]>('/users').then(r => r.data),

  getTeams: () =>
    apiClient.get<Team[]>('/teams').then(r => r.data),
};
