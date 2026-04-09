using TaskManager.Application.DTOs.Auth;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Interfaces.Services;
using TaskManager.Application.Models;
using TaskManager.Services.Helpers;

namespace TaskManager.Services;

public class AuthService(IUserRepository userRepository, JwtHelper jwt) : IAuthService
{
    public async Task<AuthResponseDto?> RegisterAsync(RegisterDto dto)
    {
        if (await userRepository.EmailExistsAsync(dto.Email))
            return null;

        var user = new User
        {
            Name = dto.Name,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
        };

        await userRepository.CreateUserAsync(user);
        return BuildResponse(user);
    }

    public async Task<AuthResponseDto?> LoginAsync(LoginDto dto)
    {
        var user = await userRepository.FindActiveByEmailAsync(dto.Email);
        if (user is null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            return null;

        return BuildResponse(user);
    }

    private AuthResponseDto BuildResponse(User user) => new()
    {
        Token = jwt.GenerateToken(user),
        UserId = user.Id,
        Name = user.Name,
        Email = user.Email,
        Role = user.Role
    };
}
