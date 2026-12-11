using TodoService.Models;
using TodoService.ViewModels;

namespace TodoService.Mappers;

public static class TodoMapper
{
    public static TodoItem ToEntity(CreateTodoViewModel vm, string userEmail) => new()
    {
        Title = vm.Title.Trim(),
        UserEmail = userEmail
    };
}