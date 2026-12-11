using TodoService.Models;
using TodoService.ViewModels;

namespace TodoService.Services;

public interface ITodoService
{
    Task<IEnumerable<TodoItem>> GetUserTodosAsync(string userEmail);
    Task<TodoItem> CreateTodoAsync(CreateTodoViewModel model, string userEmail);
    Task<TodoItem?> UpdateTodoAsync(int id, UpdateTodoViewModel model, string userEmail);
    Task<bool> DeleteTodoAsync(int id, string userEmail);
}