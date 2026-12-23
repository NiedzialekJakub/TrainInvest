using Application.CurrenciesList.Commands;
using Application.CurrenciesList.Queries;
using Application.CurrenciesLiveRates.Commands;
using Infrastructure;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();

builder.Services.AddDbContext<AppDbContext>(options =>
{
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection"));
});

builder.Services.AddInfrastructure(builder.Configuration);

builder.Services.AddCors();

builder.Services.AddMediatR(x => x.RegisterServicesFromAssemblyContaining<GetCurrenciesList.Handler>());

var app = builder.Build();

using var scope = app.Services.CreateScope();

var services = scope.ServiceProvider;
try
{
    var context = services.GetRequiredService<AppDbContext>();
    await context.Database.MigrateAsync();
    await DbInitializer.SeedData(context);
}
catch (Exception ex)
{
    var logger = services.GetRequiredService<ILogger<Program>>();
    logger.LogError(ex, "An error occurred while migrating or seeding the database.");
}

try
{
    var mediator = services.GetRequiredService<IMediator>();
    var added = await mediator.Send(new ImportCurrencyRates.Command());

    services.GetRequiredService<ILogger<Program>>()
        .LogInformation("Zaimportowano {Count} kursów walut z NBP", added);
}
catch (Exception ex)
{
    services.GetRequiredService<ILogger<Program>>()
        .LogError(ex, "Nie udało się zaimportować kursów z NBP");
}

try
{
    var mediator = services.GetRequiredService<IMediator>();
    var updated = await mediator.Send(new ImportCurrenciesLiveRates.Command());

    services.GetRequiredService<ILogger<Program>>()
        .LogInformation("Updated {Count} live currencies", updated);
}
catch(Exception ex)
{
    services.GetRequiredService<ILogger<Program>>()
        .LogError(ex, "Error ocurred during download live currencies");
}

// Configure the HTTP request pipeline.

app.UseCors(x => x.AllowAnyHeader().AllowAnyMethod().WithOrigins("https://localhost:3000"));

app.MapControllers();

app.Run();
