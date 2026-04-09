using TaskManager.Application.Models;

namespace TaskManager.Application.Interfaces.Repositories;

public interface INotificationRepository
{
    Task<IEnumerable<Notification>> GetByUserIdAsync(int userId);
    Task<Notification?> GetByIdForUserAsync(int id, int userId);
    Task<IEnumerable<Notification>> GetUnreadByUserIdAsync(int userId);
    Task CreateAsync(Notification notification);
    Task<string?> GetFcmTokenAsync(int userId);
    Task SaveChangesAsync();
}
