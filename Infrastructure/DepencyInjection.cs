using Appliaction.Interfaces;
using Application.Interfaces;
using Infrastructure.ExchangeRateFun;
using Infrastructure.Nbp;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services, IConfiguration configuration)
    {
        services.AddHttpClient<INbpClient, NbpClient>(client =>
        {
            client.BaseAddress = new Uri(configuration["Nbp:BaseUrl"] ?? "https://api.nbp.pl/");
            client.Timeout = TimeSpan.FromSeconds(30);
        });

        services.AddHttpClient<IExchangeRateFunClient, ExchangeRateFunClient>(client =>
        {
            client.BaseAddress = new Uri(configuration["ExchangeRateFun:BaseUrl"] ?? "https://api.exchangerate.fun/");
            client.Timeout = TimeSpan.FromSeconds(30);
        });

        return services;
    }
}