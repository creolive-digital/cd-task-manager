using TaskManager.API.DTOs.User;
using TaskManager.API.Models;

namespace TaskManager.API.Repositories.Interfaces;

public interface IUserRepository
{
    Task<IEnumerable<UserSummaryDto>> GetAllActiveAsync();
    Task<UserSummaryDto?> GetByIdAsync(int id);
    Task<object?> UpdateAsync(int id, Action<User> applyChanges);
}
