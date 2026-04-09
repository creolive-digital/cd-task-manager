using TaskManager.API.Models;

namespace TaskManager.API.Repositories.Interfaces;

public interface ITeamRepository
{
    Task<IEnumerable<Team>> GetAllAsync();
    Task<Team> CreateAsync(Team team);
    Task<Team?> UpdateAsync(int id, Action<Team> applyChanges);
}
