namespace TaskManager.Application.DTOs.User;

public class UserSummaryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string? AvatarUrl { get; set; }
    public int? TeamId { get; set; }
    public string? Team { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
}
