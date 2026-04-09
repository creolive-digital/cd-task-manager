import { create } from 'zustand';
import { TaskItem, TaskFilters } from '../domain';
import { taskApi } from '../api/task.api';

interface TaskState {
  tasks: TaskItem[];
  currentTask: TaskItem | null;
  loading: boolean;
  currentTaskLoading: boolean;
  loadAll: (filters?: TaskFilters) => Promise<void>;
  loadById: (id: number) => Promise<void>;
  create: (dto: Partial<TaskItem>) => Promise<void>;
  updateStatus: (id: number, status: string) => Promise<void>;
  remove: (id: number) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  currentTask: null,
  loading: false,
  currentTaskLoading: false,

  loadAll: async (filters?) => {
    set({ loading: true });
    try {
      const tasks = await taskApi.getAll(filters);
      set({ tasks, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  loadById: async (id) => {
    set({ currentTaskLoading: true });
    try {
      const task = await taskApi.getById(id);
      set({ currentTask: task, currentTaskLoading: false });
    } catch {
      set({ currentTaskLoading: false });
    }
  },

  create: async (dto) => {
    await taskApi.create(dto);
    await get().loadAll();
  },

  updateStatus: async (id, status) => {
    const updated = await taskApi.updateStatus(id, status);
    set(state => ({
      tasks: state.tasks.map(t => t.id === id ? updated : t),
      currentTask: state.currentTask?.id === id ? updated : state.currentTask,
    }));
  },

  remove: async (id) => {
    await taskApi.delete(id);
    set(state => ({ tasks: state.tasks.filter(t => t.id !== id) }));
  },
}));
