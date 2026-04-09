using TaskManager.API.Models;

namespace TaskManager.API.Repositories.Interfaces;

public interface ITaskRepository
{
    Task<IEnumerable<TaskItem>> GetAllAsync(string? status, string? priority, int? projectId, int? assignedToId);
    Task<TaskItem?> GetByIdAsync(int id);
    Task<TaskItem> CreateAsync(TaskItem task);
    Task<TaskItem?> UpdateAsync(int id, Action<TaskItem> applyChanges);
    Task<bool> DeleteAsync(int id);
}
