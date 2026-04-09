import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { User } from '../domain';
import { authApi } from '../api/auth.api';

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  isLoggedIn: () => boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loadFromStorage: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  loading: false,

  isLoggedIn: () => !!get().token,

  loadFromStorage: async () => {
    const token = await SecureStore.getItemAsync('auth_token');
    const userJson = await SecureStore.getItemAsync('auth_user');
    if (token && userJson) {
      set({ token, user: JSON.parse(userJson) });
    }
  },

  login: async (email, password) => {
    set({ loading: true });
    try {
      const res = await authApi.login(email, password);
      await SecureStore.setItemAsync('auth_token', res.token);
      await SecureStore.setItemAsync('auth_user', JSON.stringify(res.user));
      set({ user: res.user, token: res.token, loading: false });
    } catch {
      set({ loading: false });
      throw new Error('Invalid email or password');
    }
  },

  register: async (name, email, password) => {
    set({ loading: true });
    try {
      const res = await authApi.register(name, email, password);
      await SecureStore.setItemAsync('auth_token', res.token);
      await SecureStore.setItemAsync('auth_user', JSON.stringify(res.user));
      set({ user: res.user, token: res.token, loading: false });
    } catch {
      set({ loading: false });
      throw new Error('Registration failed');
    }
  },

  logout: async () => {
    await SecureStore.deleteItemAsync('auth_token');
    await SecureStore.deleteItemAsync('auth_user');
    set({ user: null, token: null });
  },
}));
