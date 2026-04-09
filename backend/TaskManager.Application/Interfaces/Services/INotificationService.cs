using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Services;

public interface INotificationService
{
    Task SendAsync(int userId, string message, string type = "Info");
    Task<IEnumerable<Notification>> GetByUserIdAsync(int userId);
    Task<Notification?> MarkAsReadAsync(int id, int userId);
    Task MarkAllAsReadAsync(int userId);
}
