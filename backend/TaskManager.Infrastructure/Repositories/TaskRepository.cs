using Microsoft.EntityFrameworkCore;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Models;
using TaskManager.Infrastructure.Data;

namespace TaskManager.Infrastructure.Repositories;

public class TaskRepository(AppDbContext db) : ITaskRepository
{
    public async Task<IEnumerable<TaskItem>> GetAllAsync(string? status, string? priority, int? projectId, int? assignedToId)
    {
        var query = db.Tasks
            .Include(t => t.AssignedTo)
            .Include(t => t.Category)
            .Include(t => t.Project)
            .AsQueryable();

        if (!string.IsNullOrEmpty(status)) query = query.Where(t => t.Status == status);
        if (!string.IsNullOrEmpty(priority)) query = query.Where(t => t.Priority == priority);
        if (projectId.HasValue) query = query.Where(t => t.ProjectId == projectId);
        if (assignedToId.HasValue) query = query.Where(t => t.AssignedToId == assignedToId);

        return await query.OrderByDescending(t => t.CreatedAt).ToListAsync();
    }

    public async Task<TaskItem?> GetByIdAsync(int id) =>
        await db.Tasks
            .Include(t => t.AssignedTo)
            .Include(t => t.CreatedBy)
            .Include(t => t.Category)
            .Include(t => t.Project)
            .Include(t => t.Comments).ThenInclude(c => c.User)
            .FirstOrDefaultAsync(t => t.Id == id);

    public async Task<TaskItem> CreateAsync(TaskItem task)
    {
        db.Tasks.Add(task);
        await db.SaveChangesAsync();
        return task;
    }

    public async Task<TaskItem?> UpdateAsync(int id, Action<TaskItem> applyChanges)
    {
        var task = await db.Tasks.FindAsync(id);
        if (task is null) return null;

        applyChanges(task);
        await db.SaveChangesAsync();
        return task;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var task = await db.Tasks.FindAsync(id);
        if (task is null) return false;

        db.Tasks.Remove(task);
        await db.SaveChangesAsync();
        return true;
    }
}
