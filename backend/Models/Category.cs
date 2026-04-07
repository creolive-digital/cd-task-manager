namespace TaskManager.API.Models;

public class Category
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Color { get; set; } = "#2980b9";

    public ICollection<TaskItem> Tasks { get; set; } = [];
}
