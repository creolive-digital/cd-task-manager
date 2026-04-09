using System.ComponentModel.DataAnnotations;

namespace TaskManager.Application.DTOs.Client;

public class CreateClientDto
{
    [Required]
    public string Name { get; set; } = string.Empty;
    public string? Email { get; set; }
    public string? Phone { get; set; }
    public string? Address { get; set; }
}
