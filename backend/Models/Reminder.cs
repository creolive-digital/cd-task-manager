namespace TaskManager.API.Models;

public class Reminder
{
    public int Id { get; set; }
    public DateTime ReminderAt { get; set; }
    public bool IsSent { get; set; } = false;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public int TaskId { get; set; }
    public TaskItem Task { get; set; } = null!;

    public int UserId { get; set; }
    public User User { get; set; } = null!;
}
