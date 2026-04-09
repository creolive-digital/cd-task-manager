using TaskManager.Application.DTOs.Team;
using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Services;

public interface ITeamService
{
    Task<IEnumerable<Team>> GetAllAsync();
    Task<Team> CreateAsync(CreateTeamDto dto);
    Task<Team?> UpdateAsync(int id, CreateTeamDto dto);
}
