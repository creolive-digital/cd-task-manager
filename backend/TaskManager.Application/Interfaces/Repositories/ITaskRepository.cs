using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Repositories;

public interface ITaskRepository
{
    Task<IEnumerable<TaskItem>> GetAllAsync(string? status, string? priority, int? projectId, int? assignedToId);
    Task<TaskItem?> GetByIdAsync(int id);
    Task<TaskItem> CreateAsync(TaskItem task);
    Task<TaskItem?> UpdateAsync(int id, Action<TaskItem> applyChanges);
    Task<bool> DeleteAsync(int id);
}
