using TaskManager.API.DTOs.Team;
using TaskManager.API.Models;

namespace TaskManager.API.Services.Interfaces;

public interface ITeamService
{
    Task<IEnumerable<Team>> GetAllAsync();
    Task<Team> CreateAsync(CreateTeamDto dto);
    Task<Team?> UpdateAsync(int id, CreateTeamDto dto);
}
