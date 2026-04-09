export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'ProjectManager' | 'Member';
  teamId?: number;
  teamName?: string;
  avatarUrl?: string;
}

export interface Team {
  id: number;
  name: string;
  description?: string;
}

export interface Client {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  status: 'Active' | 'OnHold' | 'Completed' | 'Archived';
  clientId?: number;
  clientName?: string;
  teamId?: number;
  teamName?: string;
  startDate?: string;
  endDate?: string;
  taskCount?: number;
}

export interface TaskItem {
  id: number;
  title: string;
  description?: string;
  status: 'Todo' | 'InProgress' | 'Review' | 'Done';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  projectId?: number;
  projectName?: string;
  assignedToId?: number;
  assignedToName?: string;
  createdById?: number;
  dueDate?: string;
  createdAt?: string;
}

export interface TaskFilters {
  status?: string;
  priority?: string;
  projectId?: number;
  assignedToId?: number;
}

export interface Notification {
  id: number;
  message: string;
  title?: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface Comment {
  id: number;
  taskId: number;
  userId: number;
  userName?: string;
  content: string;
  createdAt: string;
}
