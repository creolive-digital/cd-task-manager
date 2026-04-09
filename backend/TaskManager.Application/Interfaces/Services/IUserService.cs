using TaskManager.Application.DTOs.User;

namespace TaskManager.Application.Interfaces.Services;

public interface IUserService
{
    Task<IEnumerable<UserSummaryDto>> GetAllAsync();
    Task<UserSummaryDto?> GetByIdAsync(int id);
    Task<object?> UpdateAsync(int id, UpdateUserDto dto);
}
