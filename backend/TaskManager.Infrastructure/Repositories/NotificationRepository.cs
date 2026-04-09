using Microsoft.EntityFrameworkCore;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Models;
using TaskManager.Infrastructure.Data;

namespace TaskManager.Infrastructure.Repositories;

public class NotificationRepository(AppDbContext db) : INotificationRepository
{
    public async Task<IEnumerable<Notification>> GetByUserIdAsync(int userId) =>
        await db.Notifications
            .Where(n => n.UserId == userId)
            .OrderByDescending(n => n.CreatedAt)
            .ToListAsync();

    public async Task<Notification?> GetByIdForUserAsync(int id, int userId) =>
        await db.Notifications.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);

    public async Task<IEnumerable<Notification>> GetUnreadByUserIdAsync(int userId) =>
        await db.Notifications
            .Where(n => n.UserId == userId && !n.IsRead)
            .ToListAsync();

    public async Task CreateAsync(Notification notification)
    {
        db.Notifications.Add(notification);
        await db.SaveChangesAsync();
    }

    public async Task<string?> GetFcmTokenAsync(int userId)
    {
        var user = await db.Users.FindAsync(userId);
        return user?.FcmToken;
    }

    public async Task SaveChangesAsync() =>
        await db.SaveChangesAsync();
}
