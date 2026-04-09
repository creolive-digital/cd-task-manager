using TaskManager.Application.DTOs.Task;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Interfaces.Services;
using TaskManager.Application.Models;

namespace TaskManager.Services;

public class TaskService(ITaskRepository repository, INotificationService notificationService) : ITaskService
{
    public Task<IEnumerable<TaskItem>> GetAllAsync(string? status, string? priority, int? projectId, int? assignedToId) =>
        repository.GetAllAsync(status, priority, projectId, assignedToId);

    public Task<TaskItem?> GetByIdAsync(int id) => repository.GetByIdAsync(id);

    public async Task<TaskItem> CreateAsync(CreateTaskDto dto, int createdById)
    {
        var task = new TaskItem
        {
            Title = dto.Title,
            Description = dto.Description,
            Priority = dto.Priority,
            DueDate = dto.DueDate,
            ProjectId = dto.ProjectId,
            AssignedToId = dto.AssignedToId,
            CategoryId = dto.CategoryId,
            CreatedById = createdById
        };

        await repository.CreateAsync(task);

        if (dto.AssignedToId.HasValue && dto.AssignedToId != createdById)
            await notificationService.SendAsync(dto.AssignedToId.Value, $"You have been assigned a new task: {task.Title}", "TaskAssigned");

        return task;
    }

    public Task<TaskItem?> UpdateAsync(int id, UpdateTaskDto dto) =>
        repository.UpdateAsync(id, task =>
        {
            if (dto.Title is not null) task.Title = dto.Title;
            if (dto.Description is not null) task.Description = dto.Description;
            if (dto.Status is not null) task.Status = dto.Status;
            if (dto.Priority is not null) task.Priority = dto.Priority;
            if (dto.DueDate.HasValue) task.DueDate = dto.DueDate;
            if (dto.AssignedToId.HasValue) task.AssignedToId = dto.AssignedToId;
            if (dto.CategoryId.HasValue) task.CategoryId = dto.CategoryId;
        });

    public Task<TaskItem?> UpdateStatusAsync(int id, string status) =>
        repository.UpdateAsync(id, task => task.Status = status);

    public Task<bool> DeleteAsync(int id) => repository.DeleteAsync(id);
}
