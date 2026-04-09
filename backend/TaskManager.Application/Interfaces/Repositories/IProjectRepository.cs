using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Repositories;

public interface IProjectRepository
{
    Task<IEnumerable<Project>> GetAllAsync();
    Task<Project?> GetByIdAsync(int id);
    Task<Project> CreateAsync(Project project);
    Task<Project?> UpdateAsync(int id, Action<Project> applyChanges);
    Task<bool> DeleteAsync(int id);
}
