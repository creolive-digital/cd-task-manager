using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskManager.Application.DTOs.Team;
using TaskManager.Application.Interfaces.Services;

namespace TaskManager.API.Controllers;

[ApiController]
[Route("api/teams")]
[Authorize]
public class TeamsController(ITeamService teamService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll() => Ok(await teamService.GetAllAsync());

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] CreateTeamDto dto)
    {
        var team = await teamService.CreateAsync(dto);
        return CreatedAtAction(nameof(GetAll), new { id = team.Id }, team);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Update(int id, [FromBody] CreateTeamDto dto)
    {
        var team = await teamService.UpdateAsync(id, dto);
        return team is null ? NotFound() : Ok(team);
    }
}
