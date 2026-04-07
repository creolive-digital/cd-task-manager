using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.Models;

namespace TaskManager.API.Controllers;

[ApiController]
[Route("api/teams")]
[Authorize]
public class TeamsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var teams = await db.Teams.Include(t => t.Members).ToListAsync();
        return Ok(teams);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] Team team)
    {
        db.Teams.Add(team);
        await db.SaveChangesAsync();
        return CreatedAtAction(nameof(GetAll), new { id = team.Id }, team);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromBody] Team updated)
    {
        var team = await db.Teams.FindAsync(id);
        if (team is null) return NotFound();

        team.Name = updated.Name;
        team.Description = updated.Description;
        await db.SaveChangesAsync();
        return Ok(team);
    }
}
