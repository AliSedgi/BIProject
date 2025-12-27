using BI.Application.Interfaces;
using BI.Infrastructure.Context;
using BI.Infrastructure.Repositories;
using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

// CORS configuration for frontend
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:8000", 
                            "http://127.0.0.1:8000",
                            "http://localhost:3000",
                            "http://localhost:5500")
                .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});

// ۲. تنظیمات Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(); // این سرویس برای Swashbuckle است

builder.Services.AddDbContext<BIContext>(options =>
    options.UseSqlServer("Server=.;Database=BIProject;Trusted_Connection=True;TrustServerCertificate=True;"));

// ثبت ریپازیتوری‌های سازماندهی شده
builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();
builder.Services.AddScoped<IProductRepository, ProductRepository>();
builder.Services.AddScoped<ISalesRepository, SalesRepository>();
builder.Services.AddScoped<IInventoryRepository, InventoryRepository>();
builder.Services.AddScoped<IFinancialRepository, FinancialRepository>();
builder.Services.AddScoped<IAnalyticsRepository, AnalyticsRepository>();

// ریپازیتوری قدیمی برای سازگاری (اختیاری)
builder.Services.AddScoped<IBIReportRepository, BIReportRepository>();



// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{

    app.UseSwagger();

    // فعال‌سازی رابط کاربری Swagger
    app.UseSwaggerUI(options =>
    {
        // مسیر پیش‌فرض فایل json در Swashbuckle اینجاست:
        options.SwaggerEndpoint("/swagger/v1/swagger.json", "BI API V1");
        options.RoutePrefix = "swagger";
    });
}

// Enable CORS - must be before MapControllers
app.UseCors("AllowFrontend");

app.MapControllers(); 
app.UseHttpsRedirection();

var summaries = new[]
{
    "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
};

app.MapGet("/weatherforecast", () =>
{
    var forecast =  Enumerable.Range(1, 5).Select(index =>
        new WeatherForecast
        (
            DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            Random.Shared.Next(-20, 55),
            summaries[Random.Shared.Next(summaries.Length)]
        ))
        .ToArray();
    return forecast;
})
.WithName("GetWeatherForecast");

app.Run();

record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}
