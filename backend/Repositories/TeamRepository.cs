using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.Models;
using TaskManager.API.Repositories.Interfaces;

namespace TaskManager.API.Repositories;

public class TeamRepository(AppDbContext db) : ITeamRepository
{
    public async Task<IEnumerable<Team>> GetAllAsync() =>
        await db.Teams.Include(t => t.Members).ToListAsync();

    public async Task<Team> CreateAsync(Team team)
    {
        db.Teams.Add(team);
        await db.SaveChangesAsync();
        return team;
    }

    public async Task<Team?> UpdateAsync(int id, Action<Team> applyChanges)
    {
        var team = await db.Teams.FindAsync(id);
        if (team is null) return null;

        applyChanges(team);
        await db.SaveChangesAsync();
        return team;
    }
}
