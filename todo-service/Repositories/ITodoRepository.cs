using TodoService.Models;

namespace TodoService.Repositories;

public interface ITodoRepository
{
    Task<IEnumerable<TodoItem>> GetAllByUserAsync(string userEmail);
    Task<TodoItem?> GetByIdAsync(int id);
    Task<TodoItem> AddAsync(TodoItem todo);
    Task UpdateAsync(TodoItem todo);
    Task DeleteAsync(TodoItem todo);
}