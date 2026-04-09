using Microsoft.EntityFrameworkCore;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Models;
using TaskManager.Infrastructure.Data;

namespace TaskManager.Infrastructure.Repositories;

public class ProjectRepository(AppDbContext db) : IProjectRepository
{
    public async Task<IEnumerable<Project>> GetAllAsync() =>
        await db.Projects
            .Include(p => p.Client)
            .Include(p => p.Team)
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();

    public async Task<Project?> GetByIdAsync(int id) =>
        await db.Projects
            .Include(p => p.Client)
            .Include(p => p.Team).ThenInclude(t => t!.Members)
            .Include(p => p.Tasks)
            .FirstOrDefaultAsync(p => p.Id == id);

    public async Task<Project> CreateAsync(Project project)
    {
        db.Projects.Add(project);
        await db.SaveChangesAsync();
        return project;
    }

    public async Task<Project?> UpdateAsync(int id, Action<Project> applyChanges)
    {
        var project = await db.Projects.FindAsync(id);
        if (project is null) return null;

        applyChanges(project);
        await db.SaveChangesAsync();
        return project;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var project = await db.Projects.FindAsync(id);
        if (project is null) return false;

        db.Projects.Remove(project);
        await db.SaveChangesAsync();
        return true;
    }
}
