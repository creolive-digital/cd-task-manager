namespace TaskManager.API.Models;

public class Project
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public string Status { get; set; } = "Active"; // Active, OnHold, Completed, Archived
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int? ClientId { get; set; }
    public Client? Client { get; set; }

    public int? TeamId { get; set; }
    public Team? Team { get; set; }

    public ICollection<TaskItem> Tasks { get; set; } = [];
}
