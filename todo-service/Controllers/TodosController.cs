using Microsoft.AspNetCore.Mvc;
using TodoService.Services;
using TodoService.ViewModels;

namespace TodoService.Controllers;

[Route("api/todos")]
public class TodosController : Controller
{
    private readonly ITodoService _todoService;

    public TodosController(ITodoService todoService)
    {
        _todoService = todoService;
    }

    private string GetCurrentUser() =>
        Request.Headers["X-User-Id"].FirstOrDefault() ?? string.Empty;

    [HttpGet]
    public async Task<IActionResult> Index()
    {
        var userEmail = GetCurrentUser();
        if (string.IsNullOrEmpty(userEmail)) return Unauthorized();

        var todos = await _todoService.GetUserTodosAsync(userEmail);
        return Json(todos);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateTodoViewModel model)
    {
        var userEmail = GetCurrentUser();
        if (string.IsNullOrEmpty(userEmail)) return Unauthorized();

        if (!ModelState.IsValid || string.IsNullOrWhiteSpace(model.Title))
            return BadRequest(new { error = "Le titre est obligatoire." });

        var created = await _todoService.CreateTodoAsync(model, userEmail);
        return Json(created);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Edit(int id, [FromBody] UpdateTodoViewModel model)
    {
        var userEmail = GetCurrentUser();
        if (string.IsNullOrEmpty(userEmail)) return Unauthorized();

        var updated = await _todoService.UpdateTodoAsync(id, model, userEmail);
        if (updated == null) return NotFound();
        return Json(updated);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var userEmail = GetCurrentUser();
        if (string.IsNullOrEmpty(userEmail)) return Unauthorized();

        var deleted = await _todoService.DeleteTodoAsync(id, userEmail);
        if (!deleted) return NotFound();
        return Json(new { message = "Todo supprimé" });
    }
}