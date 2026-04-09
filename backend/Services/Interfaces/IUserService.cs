using TaskManager.API.DTOs.User;

namespace TaskManager.API.Services.Interfaces;

public interface IUserService
{
    Task<IEnumerable<UserSummaryDto>> GetAllAsync();
    Task<UserSummaryDto?> GetByIdAsync(int id);
    Task<object?> UpdateAsync(int id, UpdateUserDto dto);
}
