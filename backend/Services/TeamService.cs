using TaskManager.API.DTOs.Team;
using TaskManager.API.Models;
using TaskManager.API.Repositories.Interfaces;
using TaskManager.API.Services.Interfaces;

namespace TaskManager.API.Services;

public class TeamService(ITeamRepository repository) : ITeamService
{
    public Task<IEnumerable<Team>> GetAllAsync() => repository.GetAllAsync();

    public Task<Team> CreateAsync(CreateTeamDto dto)
    {
        var team = new Team
        {
            Name = dto.Name,
            Description = dto.Description
        };
        return repository.CreateAsync(team);
    }

    public Task<Team?> UpdateAsync(int id, CreateTeamDto dto) =>
        repository.UpdateAsync(id, team =>
        {
            team.Name = dto.Name;
            team.Description = dto.Description;
        });
}
