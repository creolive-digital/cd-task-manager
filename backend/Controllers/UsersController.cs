using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.DTOs.User;

namespace TaskManager.API.Controllers;

[ApiController]
[Route("api/users")]
[Authorize]
public class UsersController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var users = await db.Users
            .Where(u => u.IsActive)
            .Include(u => u.Team)
            .Select(u => new { u.Id, u.Name, u.Email, u.Role, u.AvatarUrl, u.TeamId, Team = u.Team == null ? null : u.Team.Name })
            .ToListAsync();
        return Ok(users);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var user = await db.Users
            .Include(u => u.Team)
            .Select(u => new { u.Id, u.Name, u.Email, u.Role, u.AvatarUrl, u.TeamId, u.IsActive, u.CreatedAt })
            .FirstOrDefaultAsync(u => u.Id == id);

        if (user is null) return NotFound();
        return Ok(user);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, UpdateUserDto dto)
    {
        var user = await db.Users.FindAsync(id);
        if (user is null) return NotFound();

        if (dto.Name is not null) user.Name = dto.Name;
        if (dto.AvatarUrl is not null) user.AvatarUrl = dto.AvatarUrl;
        if (dto.FcmToken is not null) user.FcmToken = dto.FcmToken;
        if (dto.Role is not null) user.Role = dto.Role;
        if (dto.TeamId.HasValue) user.TeamId = dto.TeamId;
        if (dto.IsActive.HasValue) user.IsActive = dto.IsActive.Value;

        await db.SaveChangesAsync();
        return Ok(new { user.Id, user.Name, user.Email, user.Role, user.AvatarUrl });
    }
}
