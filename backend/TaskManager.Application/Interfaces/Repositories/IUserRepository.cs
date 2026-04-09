using TaskManager.Application.DTOs.User;
using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Repositories;

public interface IUserRepository
{
    // Auth
    Task<bool> EmailExistsAsync(string email);
    Task<User> CreateUserAsync(User user);
    Task<User?> FindActiveByEmailAsync(string email);

    // Management
    Task<IEnumerable<UserSummaryDto>> GetAllActiveAsync();
    Task<UserSummaryDto?> GetByIdAsync(int id);
    Task<object?> UpdateAsync(int id, Action<User> applyChanges);
}
