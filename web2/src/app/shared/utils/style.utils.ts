export function getPriorityClass(priority: string): string {
  const map: Record<string, string> = {
    Low: 'chip-low', Medium: 'chip-medium', High: 'chip-high', Critical: 'chip-critical'
  };
  return map[priority] ?? '';
}

export function getStatusClass(status: string): string {
  const map: Record<string, string> = {
    Todo: 'chip-todo', InProgress: 'chip-inprogress', Review: 'chip-review', Done: 'chip-done'
  };
  return map[status] ?? '';
}

export function getProjectStatusClass(status: string): string {
  const map: Record<string, string> = {
    Active: 'status-active', OnHold: 'status-onhold',
    Completed: 'status-completed', Archived: 'status-archived'
  };
  return map[status] ?? '';
}

export function getRoleClass(role: string): string {
  const map: Record<string, string> = {
    Admin: 'role-admin', ProjectManager: 'role-pm', Member: 'role-member'
  };
  return map[role] ?? '';
}

export function getInitials(name?: string): string {
  if (!name) return '?';
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
}

export function isOverdue(dueDate?: string): boolean {
  if (!dueDate) return false;
  return new Date(dueDate) < new Date();
}
