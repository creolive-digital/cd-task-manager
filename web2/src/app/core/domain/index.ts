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
  memberCount?: number;
}

export interface Client {
  id: number;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  address?: string;
  notes?: string;
  createdAt?: string;
}

export interface Project {
  id: number;
  name: string;
  description?: string;
  status: 'Active' | 'OnHold' | 'Completed' | 'Archived';
  startDate?: string;
  endDate?: string;
  clientId?: number;
  clientName?: string;
  teamId?: number;
  teamName?: string;
  managerId?: number;
  managerName?: string;
  createdAt?: string;
}

export interface TaskItem {
  id: number;
  title: string;
  description?: string;
  status: 'Todo' | 'InProgress' | 'Review' | 'Done';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  dueDate?: string;
  projectId?: number;
  projectName?: string;
  assignedToId?: number;
  assignedToName?: string;
  assignedToAvatar?: string;
  creatorId?: number;
  creatorName?: string;
  createdAt?: string;
  updatedAt?: string;
  tags?: string[];
  comments?: Comment[];
}

export interface TaskFilters {
  status?: string;
  priority?: string;
  projectId?: number;
  assignedToId?: number;
  search?: string;
}

export interface Comment {
  id: number;
  taskId: number;
  userId: number;
  userName: string;
  content: string;
  createdAt: string;
}

export interface Notification {
  id: number;
  userId: number;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
  relatedEntityId?: number;
  relatedEntityType?: string;
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  userId: number;
  name: string;
  email: string;
  role: 'Admin' | 'ProjectManager' | 'Member';
}

export interface Category {
  id: number;
  name: string;
  color?: string;
}
