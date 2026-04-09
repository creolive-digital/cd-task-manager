using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Repositories;

public interface ITeamRepository
{
    Task<IEnumerable<Team>> GetAllAsync();
    Task<Team> CreateAsync(Team team);
    Task<Team?> UpdateAsync(int id, Action<Team> applyChanges);
}
