using System.ComponentModel.DataAnnotations;

namespace TaskManager.Application.DTOs.Project;

public class CreateProjectDto
{
    [Required]
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public int? ClientId { get; set; }
    public int? TeamId { get; set; }
}
