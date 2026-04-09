namespace TaskManager.Application.DTOs.User;

public class UpdateUserDto
{
    public string? Name { get; set; }
    public string? AvatarUrl { get; set; }
    public string? FcmToken { get; set; }
    public string? Role { get; set; }
    public int? TeamId { get; set; }
    public bool? IsActive { get; set; }
}
