using System.Net.Http.Json;
using Application.Interfaces;

namespace Infrastructure.ExchangeRateFun;

// DTO z API
internal record ExchangeRateFunResponseDto(long Timestamp, Dictionary<string, double>? Rates);

internal class ExchangeRateFunClient(HttpClient http) : IExchangeRateFunClient
{
    public async Task<List<ExternalLiveRate>> GetLiveRatesAsync(string baseCurrency, CancellationToken ct)
    {
        var response = await http.GetFromJsonAsync<ExchangeRateFunResponseDto>(
                $"latest?base={Uri.EscapeDataString(baseCurrency)}", ct)
            ?? throw new InvalidOperationException("Pusta odpowiedź z API exchangerate.fun");

        if (response.Rates is null)
            throw new InvalidOperationException("Brak pola 'rates' w odpowiedzi exchangerate.fun");

        var timestamp = DateTimeOffset.FromUnixTimeSeconds(response.Timestamp).UtcDateTime;

        return response.Rates
            .Select(r => new ExternalLiveRate(r.Key, timestamp, r.Value))
            .ToList();
    }
}