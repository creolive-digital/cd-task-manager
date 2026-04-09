using TaskManager.Application.DTOs.User;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Interfaces.Services;

namespace TaskManager.Services;

public class UserService(IUserRepository repository) : IUserService
{
    public Task<IEnumerable<UserSummaryDto>> GetAllAsync() => repository.GetAllActiveAsync();

    public Task<UserSummaryDto?> GetByIdAsync(int id) => repository.GetByIdAsync(id);

    public Task<object?> UpdateAsync(int id, UpdateUserDto dto) =>
        repository.UpdateAsync(id, user =>
        {
            if (dto.Name is not null) user.Name = dto.Name;
            if (dto.AvatarUrl is not null) user.AvatarUrl = dto.AvatarUrl;
            if (dto.FcmToken is not null) user.FcmToken = dto.FcmToken;
            if (dto.Role is not null) user.Role = dto.Role;
            if (dto.TeamId.HasValue) user.TeamId = dto.TeamId;
            if (dto.IsActive.HasValue) user.IsActive = dto.IsActive.Value;
        });
}
