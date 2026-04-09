using TaskManager.Application.DTOs.Project;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Interfaces.Services;
using TaskManager.Application.Models;

namespace TaskManager.Services;

public class ProjectService(IProjectRepository repository) : IProjectService
{
    public Task<IEnumerable<Project>> GetAllAsync() => repository.GetAllAsync();

    public Task<Project?> GetByIdAsync(int id) => repository.GetByIdAsync(id);

    public Task<Project> CreateAsync(CreateProjectDto dto)
    {
        var project = new Project
        {
            Name = dto.Name,
            Description = dto.Description,
            StartDate = dto.StartDate,
            EndDate = dto.EndDate,
            ClientId = dto.ClientId,
            TeamId = dto.TeamId
        };
        return repository.CreateAsync(project);
    }

    public Task<Project?> UpdateAsync(int id, CreateProjectDto dto) =>
        repository.UpdateAsync(id, project =>
        {
            project.Name = dto.Name;
            project.Description = dto.Description;
            project.StartDate = dto.StartDate;
            project.EndDate = dto.EndDate;
            project.ClientId = dto.ClientId;
            project.TeamId = dto.TeamId;
        });

    public Task<bool> DeleteAsync(int id) => repository.DeleteAsync(id);
}
