namespace TodoService.ViewModels;

public class UpdateTodoViewModel
{
    public string Title { get; set; } = string.Empty;
    public bool IsCompleted { get; set; }
}