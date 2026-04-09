using TaskManager.API.DTOs.Project;
using TaskManager.API.Models;

namespace TaskManager.API.Services.Interfaces;

public interface IProjectService
{
    Task<IEnumerable<Project>> GetAllAsync();
    Task<Project?> GetByIdAsync(int id);
    Task<Project> CreateAsync(CreateProjectDto dto);
    Task<Project?> UpdateAsync(int id, CreateProjectDto dto);
    Task<bool> DeleteAsync(int id);
}
