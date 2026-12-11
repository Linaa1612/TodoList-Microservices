using Microsoft.EntityFrameworkCore;
using TodoService.Data;
using TodoService.Models;

namespace TodoService.Repositories;

public class TodoRepository : ITodoRepository
{
    private readonly TodoDbContext _context;
    public TodoRepository(TodoDbContext context) => _context = context;

    public async Task<IEnumerable<TodoItem>> GetAllByUserAsync(string userEmail) =>
        await _context.Todos
            .Where(t => t.UserEmail == userEmail)
            .OrderByDescending(t => t.CreatedAt)
            .ToListAsync();

    public async Task<TodoItem?> GetByIdAsync(int id) =>
        await _context.Todos.FindAsync(id);

    public async Task<TodoItem> AddAsync(TodoItem todo)
    {
        _context.Todos.Add(todo);
        await _context.SaveChangesAsync();
        return todo;
    }

    public async Task UpdateAsync(TodoItem todo)
    {
        _context.Todos.Update(todo);
        await _context.SaveChangesAsync();
    }

    public async Task DeleteAsync(TodoItem todo)
    {
        _context.Todos.Remove(todo);
        await _context.SaveChangesAsync();
    }
}