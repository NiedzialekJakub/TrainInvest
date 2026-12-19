using System.Net.Http.Json;
using Appliaction.Interfaces;

namespace Infrastructure.Nbp;

// DTO z API
internal record NbpTableDto(DateOnly EffectiveDate, List<NbpRateDto> Rates);
internal record NbpRateDto(string Code, double Mid);

internal class NbpClient(HttpClient http) : INbpClient
{
    public async Task<List<ExternalRate>> GetLastTablesAsync(int count, CancellationToken ct)
    {
        var tables = await http.GetFromJsonAsync<List<NbpTableDto>>(
                $"api/exchangerates/tables/A/last/{count}/?format=json", ct)
            ?? throw new InvalidOperationException("Pusta odpowiedź z API NBP");

        return tables
            .SelectMany(t => t.Rates.Select(r => new ExternalRate(r.Code, t.EffectiveDate, r.Mid)))
            .ToList();
    }
}