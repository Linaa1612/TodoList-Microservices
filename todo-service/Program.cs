using Microsoft.EntityFrameworkCore;
using TodoService.Data;
using TodoService.Repositories;
using TodoService.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Activation de l'architecture MVC (Controllers + Views/JSON)
builder.Services.AddControllersWithViews();

// 2. Connexion à PostgreSQL
builder.Services.AddDbContext<TodoDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// 3. Injection des dépendances (Principe D - Inversion des dépendances)
builder.Services.AddScoped<ITodoRepository, TodoRepository>();
builder.Services.AddScoped<ITodoService, TodoManager>();

var app = builder.Build();

// Création automatique de la table PostgreSQL au démarrage
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<TodoDbContext>();
    db.Database.EnsureCreated();
}

app.UseRouting();

// 4. Routage MVC classique + support des attributs [Route("api/todos")]
app.MapControllerRoute(
    name: "default",
    pattern: "{controller=Todos}/{action=Index}/{id?}");

app.Run();