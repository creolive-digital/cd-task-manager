using Microsoft.Extensions.Logging;
using TaskManager.Application.Interfaces.Repositories;
using TaskManager.Application.Interfaces.Services;
using TaskManager.Application.Models;

namespace TaskManager.Services;

public class NotificationService(INotificationRepository repository, ILogger<NotificationService> logger) : INotificationService
{
    public async Task SendAsync(int userId, string message, string type = "Info")
    {
        var notification = new Notification
        {
            UserId = userId,
            Message = message,
            Type = type
        };

        await repository.CreateAsync(notification);

        var fcmToken = await repository.GetFcmTokenAsync(userId);
        if (fcmToken is not null)
            await SendPushAsync(fcmToken, message, type);
    }

    public Task<IEnumerable<Notification>> GetByUserIdAsync(int userId) =>
        repository.GetByUserIdAsync(userId);

    public async Task<Notification?> MarkAsReadAsync(int id, int userId)
    {
        var notification = await repository.GetByIdForUserAsync(id, userId);
        if (notification is null) return null;

        notification.IsRead = true;
        await repository.SaveChangesAsync();
        return notification;
    }

    public async Task MarkAllAsReadAsync(int userId)
    {
        var notifications = (await repository.GetUnreadByUserIdAsync(userId)).ToList();
        notifications.ForEach(n => n.IsRead = true);
        await repository.SaveChangesAsync();
    }

    private async Task SendPushAsync(string fcmToken, string message, string type)
    {
        try
        {
            var fcmMessage = new FirebaseAdmin.Messaging.Message
            {
                Token = fcmToken,
                Notification = new FirebaseAdmin.Messaging.Notification
                {
                    Title = "Task Manager",
                    Body = message
                },
                Data = new Dictionary<string, string> { ["type"] = type }
            };

            await FirebaseAdmin.Messaging.FirebaseMessaging.DefaultInstance.SendAsync(fcmMessage);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to send push notification to token {Token}", fcmToken);
        }
    }
}
