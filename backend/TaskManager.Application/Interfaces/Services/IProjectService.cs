using TaskManager.Application.DTOs.Project;
using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Services;

public interface IProjectService
{
    Task<IEnumerable<Project>> GetAllAsync();
    Task<Project?> GetByIdAsync(int id);
    Task<Project> CreateAsync(CreateProjectDto dto);
    Task<Project?> UpdateAsync(int id, CreateProjectDto dto);
    Task<bool> DeleteAsync(int id);
}
