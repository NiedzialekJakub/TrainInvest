using System.Runtime.CompilerServices;
using Application.Interfaces;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.CurrenciesLiveRates.Commands;

public class ImportCurrenciesLiveRates
{
    public class Command : IRequest<int> {}

    public class Handler(AppDbContext context, IExchangeRateFunClient client) : IRequestHandler<Command, int>
    {
        private const string baseCurrency = "PLN";
        public async Task<int> Handle(Command request, CancellationToken ct)
        {
            var liveRates = await client.GetLiveRatesAsync(baseCurrency, ct);
            if(liveRates.Count == 0) return 0;

            var currencyIds = await context.Currencies.ToDictionaryAsync(c => c.Shortcut, c => c.Id, 
                StringComparer.OrdinalIgnoreCase, ct);

            var existing = await context.CurrenciesLiveRates.ToDictionaryAsync(r => r.CurrencyId, ct);

            var changed = 0;

            foreach (var rate in liveRates)
            {
                if(!currencyIds.TryGetValue(rate.Code, out var currencyId)) continue;

                if(rate.Rate <= 0) continue;

                var plnPerUnit = 1 / rate.Rate;

                if(existing.TryGetValue(currencyId, out var row))
                {
                    row.Rate = plnPerUnit;
                    row.Date = rate.Timestamp;
                }
                else
                {
                    context.CurrenciesLiveRates.Add(new CurrenciesLiveRate
                    {
                        CurrencyId = currencyId,
                        Date = rate.Timestamp,
                        Rate = plnPerUnit
                    });

                    changed++;
                }
            }

            await context.SaveChangesAsync(ct);

            return changed;
        }
    }
}