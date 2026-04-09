using TaskManager.Application.DTOs.Team;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Interfaces.Services;
using TaskManager.Application.Models;

namespace TaskManager.Services;

public class TeamService(ITeamRepository repository) : ITeamService
{
    public Task<IEnumerable<Team>> GetAllAsync() => repository.GetAllAsync();

    public Task<Team> CreateAsync(CreateTeamDto dto)
    {
        var team = new Team { Name = dto.Name, Description = dto.Description };
        return repository.CreateAsync(team);
    }

    public Task<Team?> UpdateAsync(int id, CreateTeamDto dto) =>
        repository.UpdateAsync(id, team =>
        {
            team.Name = dto.Name;
            team.Description = dto.Description;
        });
}
