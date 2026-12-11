using TodoService.Mappers;
using TodoService.Models;
using TodoService.Repositories;
using TodoService.ViewModels;

namespace TodoService.Services;

public class TodoManager : ITodoService
{
    private readonly ITodoRepository _repository;
    public TodoManager(ITodoRepository repository) => _repository = repository;

    public Task<IEnumerable<TodoItem>> GetUserTodosAsync(string userEmail) =>
        _repository.GetAllByUserAsync(userEmail);

    public async Task<TodoItem> CreateTodoAsync(CreateTodoViewModel model, string userEmail)
    {
        var entity = TodoMapper.ToEntity(model, userEmail);
        return await _repository.AddAsync(entity);
    }

    public async Task<TodoItem?> UpdateTodoAsync(int id, UpdateTodoViewModel model, string userEmail)
    {
        var todo = await _repository.GetByIdAsync(id);
        if (todo == null || todo.UserEmail != userEmail) return null;

        todo.Title = string.IsNullOrWhiteSpace(model.Title) ? todo.Title : model.Title.Trim();
        todo.IsCompleted = model.IsCompleted;

        await _repository.UpdateAsync(todo);
        return todo;
    }

    public async Task<bool> DeleteTodoAsync(int id, string userEmail)
    {
        var todo = await _repository.GetByIdAsync(id);
        if (todo == null || todo.UserEmail != userEmail) return false;

        await _repository.DeleteAsync(todo);
        return true;
    }
}