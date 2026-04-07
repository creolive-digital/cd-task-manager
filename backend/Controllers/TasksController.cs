using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.DTOs.Task;
using TaskManager.API.Models;
using TaskManager.API.Services;

namespace TaskManager.API.Controllers;

[ApiController]
[Route("api/tasks")]
[Authorize]
public class TasksController(AppDbContext db, NotificationService notificationService) : ControllerBase
{
    private int CurrentUserId =>
        int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet]
    public async Task<IActionResult> GetAll(
        [FromQuery] string? status,
        [FromQuery] string? priority,
        [FromQuery] int? projectId,
        [FromQuery] int? assignedToId)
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

        var tasks = await query.OrderByDescending(t => t.CreatedAt).ToListAsync();
        return Ok(tasks);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var task = await db.Tasks
            .Include(t => t.AssignedTo)
            .Include(t => t.CreatedBy)
            .Include(t => t.Category)
            .Include(t => t.Project)
            .Include(t => t.Comments).ThenInclude(c => c.User)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (task is null) return NotFound();
        return Ok(task);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateTaskDto dto)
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
            CreatedById = CurrentUserId
        };

        db.Tasks.Add(task);
        await db.SaveChangesAsync();

        if (dto.AssignedToId.HasValue && dto.AssignedToId != CurrentUserId)
            await notificationService.SendAsync(dto.AssignedToId.Value, $"You have been assigned a new task: {task.Title}", "TaskAssigned");

        return CreatedAtAction(nameof(GetById), new { id = task.Id }, task);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, UpdateTaskDto dto)
    {
        var task = await db.Tasks.FindAsync(id);
        if (task is null) return NotFound();

        if (dto.Title is not null) task.Title = dto.Title;
        if (dto.Description is not null) task.Description = dto.Description;
        if (dto.Status is not null) task.Status = dto.Status;
        if (dto.Priority is not null) task.Priority = dto.Priority;
        if (dto.DueDate.HasValue) task.DueDate = dto.DueDate;
        if (dto.AssignedToId.HasValue) task.AssignedToId = dto.AssignedToId;
        if (dto.CategoryId.HasValue) task.CategoryId = dto.CategoryId;

        await db.SaveChangesAsync();
        return Ok(task);
    }

    [HttpPatch("{id}/status")]
    public async Task<IActionResult> UpdateStatus(int id, [FromBody] string status)
    {
        var task = await db.Tasks.FindAsync(id);
        if (task is null) return NotFound();

        task.Status = status;
        await db.SaveChangesAsync();
        return Ok(task);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var task = await db.Tasks.FindAsync(id);
        if (task is null) return NotFound();

        db.Tasks.Remove(task);
        await db.SaveChangesAsync();
        return NoContent();
    }
}
