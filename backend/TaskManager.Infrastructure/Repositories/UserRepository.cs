using Microsoft.EntityFrameworkCore;
using TaskManager.Application.DTOs.User;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Models;
using TaskManager.Infrastructure.Data;

namespace TaskManager.Infrastructure.Repositories;

public class UserRepository(AppDbContext db) : IUserRepository
{
    public async Task<IEnumerable<UserSummaryDto>> GetAllActiveAsync() =>
        await db.Users
            .Where(u => u.IsActive)
            .Include(u => u.Team)
            .Select(u => new UserSummaryDto
            {
                Id = u.Id,
                Name = u.Name,
                Email = u.Email,
                Role = u.Role,
                AvatarUrl = u.AvatarUrl,
                TeamId = u.TeamId,
                Team = u.Team == null ? null : u.Team.Name
            })
            .ToListAsync();

    public async Task<UserSummaryDto?> GetByIdAsync(int id) =>
        await db.Users
            .Select(u => new UserSummaryDto
            {
                Id = u.Id,
                Name = u.Name,
                Email = u.Email,
                Role = u.Role,
                AvatarUrl = u.AvatarUrl,
                TeamId = u.TeamId,
                IsActive = u.IsActive,
                CreatedAt = u.CreatedAt
            })
            .FirstOrDefaultAsync(u => u.Id == id);

    public async Task<bool> EmailExistsAsync(string email) =>
        await db.Users.AnyAsync(u => u.Email == email);

    public async Task<User> CreateUserAsync(User user)
    {
        db.Users.Add(user);
        await db.SaveChangesAsync();
        return user;
    }

    public async Task<User?> FindActiveByEmailAsync(string email) =>
        await db.Users.FirstOrDefaultAsync(u => u.Email == email && u.IsActive);

    public async Task<object?> UpdateAsync(int id, Action<User> applyChanges)
    {
        var user = await db.Users.FindAsync(id);
        if (user is null) return null;

        applyChanges(user);
        await db.SaveChangesAsync();

        return new { user.Id, user.Name, user.Email, user.Role, user.AvatarUrl };
    }
}
