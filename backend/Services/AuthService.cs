using TaskManager.API.Data;
using TaskManager.API.DTOs.Auth;
using TaskManager.API.Helpers;
using TaskManager.API.Models;
using TaskManager.API.Services.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace TaskManager.API.Services;

public class AuthService(AppDbContext db, JwtHelper jwt) : IAuthService
{
    public async Task<AuthResponseDto?> RegisterAsync(RegisterDto dto)
    {
        if (await db.Users.AnyAsync(u => u.Email == dto.Email))
            return null;

        var user = new User
        {
            Name = dto.Name,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
        };

        db.Users.Add(user);
        await db.SaveChangesAsync();

        return BuildResponse(user);
    }

    public async Task<AuthResponseDto?> LoginAsync(LoginDto dto)
    {
        var user = await db.Users.FirstOrDefaultAsync(u => u.Email == dto.Email && u.IsActive);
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
