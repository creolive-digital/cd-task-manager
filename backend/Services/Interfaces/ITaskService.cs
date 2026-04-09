using TaskManager.API.DTOs.Task;
using TaskManager.API.Models;

namespace TaskManager.API.Services.Interfaces;

public interface ITaskService
{
    Task<IEnumerable<TaskItem>> GetAllAsync(string? status, string? priority, int? projectId, int? assignedToId);
    Task<TaskItem?> GetByIdAsync(int id);
    Task<TaskItem> CreateAsync(CreateTaskDto dto, int createdById);
    Task<TaskItem?> UpdateAsync(int id, UpdateTaskDto dto);
    Task<TaskItem?> UpdateStatusAsync(int id, string status);
    Task<bool> DeleteAsync(int id);
}
