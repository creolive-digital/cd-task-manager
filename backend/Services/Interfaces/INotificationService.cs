using TaskManager.API.Models;

namespace TaskManager.API.Services.Interfaces;

public interface INotificationService
{
    Task SendAsync(int userId, string message, string type = "Info");
    Task<IEnumerable<Notification>> GetByUserIdAsync(int userId);
    Task<Notification?> MarkAsReadAsync(int id, int userId);
    Task MarkAllAsReadAsync(int userId);
}
