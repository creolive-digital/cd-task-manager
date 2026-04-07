using Microsoft.EntityFrameworkCore;
using TaskManager.API.Data;
using TaskManager.API.Models;

namespace TaskManager.API.Services;

public class NotificationService(AppDbContext db, ILogger<NotificationService> logger)
{
    public async Task SendAsync(int userId, string message, string type = "Info")
    {
        var notification = new Notification
        {
            UserId = userId,
            Message = message,
            Type = type
        };

        db.Notifications.Add(notification);
        await db.SaveChangesAsync();

        var user = await db.Users.FindAsync(userId);
        if (user?.FcmToken is not null)
            await SendPushAsync(user.FcmToken, message, type);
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
