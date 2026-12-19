using Appliaction.Interfaces;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Appliaction.CurrenciesList.Commands;

public class ImportCurrencyRates
{
    public class Command : IRequest<int> { }

    public class Handler(AppDbContext context, INbpClient nbpClient) : IRequestHandler<Command, int>
    {
        private const int TablesCount = 30;

        public async Task<int> Handle(Command request, CancellationToken ct)
        {
            var externalRates = await nbpClient.GetLastTablesAsync(TablesCount, ct);
            if (externalRates.Count == 0) return 0;

            var currencyIds = await context.Currencies
                .ToDictionaryAsync(c => c.Shortcut, c => c.Id, StringComparer.OrdinalIgnoreCase, ct);

            var minDate = externalRates.Min(r => r.Date).ToDateTime(TimeOnly.MinValue);

            var existing = (await context.CurrenciesRates
                    .Where(r => r.Date >= minDate)
                    .Select(r => new { r.CurrencyId, r.Date })
                    .ToListAsync(ct))
                .Select(r => (r.CurrencyId, Date: DateOnly.FromDateTime(r.Date)))
                .ToHashSet();

            var newRates = new List<CurrenciesRates>();

            foreach (var rate in externalRates)
            {
                if (!currencyIds.TryGetValue(rate.Code, out var currencyId)) continue;

                if (existing.Contains((currencyId, rate.Date))) continue;

                newRates.Add(new CurrenciesRates
                {
                    CurrencyId = currencyId,
                    Date = rate.Date.ToDateTime(TimeOnly.MinValue),
                    Rate = rate.Rate
                });
            }

            if (newRates.Count == 0) return 0;

            await context.CurrenciesRates.AddRangeAsync(newRates, ct);
            await context.SaveChangesAsync(ct);

            return newRates.Count;
        }
    }
}