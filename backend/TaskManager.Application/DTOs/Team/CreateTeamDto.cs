using System.ComponentModel.DataAnnotations;

namespace TaskManager.Application.DTOs.Team;

public class CreateTeamDto
{
    [Required]
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
}
