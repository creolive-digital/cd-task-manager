using TaskManager.Application.DTOs.Auth;

namespace TaskManager.Application.Interfaces.Services;

public interface IAuthService
{
    Task<AuthResponseDto?> RegisterAsync(RegisterDto dto);
    Task<AuthResponseDto?> LoginAsync(LoginDto dto);
}
