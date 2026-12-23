namespace Application.Interfaces;

public record ExternalLiveRate(string Code, DateTime Timestamp, double Rate);

public interface IExchangeRateFunClient
{
    Task<List<ExternalLiveRate>> GetLiveRatesAsync(string baseCurrency, CancellationToken ct);
}