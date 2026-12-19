namespace Appliaction.Interfaces;

public record LiveRate(string Code, DateOnly Date, double Rate);

public interface IExchangeRateFunClient
{
    Task<List<LiveRate>> GetLiveRatesAsync(string baseCurrency, CancellationToken ct);
}