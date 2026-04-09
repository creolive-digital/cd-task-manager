import { create } from 'zustand';
import { Project } from '../domain';
import { projectApi } from '../api/project.api';

interface ProjectState {
  projects: Project[];
  loading: boolean;
  loadAll: () => Promise<void>;
  create: (dto: Partial<Project>) => Promise<void>;
  remove: (id: number) => Promise<void>;
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  loading: false,

  loadAll: async () => {
    set({ loading: true });
    try {
      const projects = await projectApi.getAll();
      set({ projects, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  create: async (dto) => {
    await projectApi.create(dto);
    await get().loadAll();
  },

  remove: async (id) => {
    await projectApi.delete(id);
    set(state => ({ projects: state.projects.filter(p => p.id !== id) }));
  },
}));
