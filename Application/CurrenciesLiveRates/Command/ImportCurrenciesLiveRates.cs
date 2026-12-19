using Appliaction.Interfaces;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.CurrenciesLiveRates.Commands;

public class ImportCurrenciesLiveRates
{
    public class Command : IRequest<int> {}

    public class Handler(AppDbContext context, IExchangeRateFunClient exchangeRateFunClient) : IRequestHandler<Command, int>
    {
        private const string BaseRate = "PLN";
        public async Task<int> Handle(Command request, CancellationToken cancellationToken)
        {
            var liveRates = await exchangeRateFunClient.GetLiveRatesAsync(BaseRate, cancellationToken);
            if(liveRates.Count == 0) return 0;

            var currencyIds = await context.Currencies.ToDictionaryAsync(c => c.Shortcut, c => c.Id, 
                StringComparer.OrdinalIgnoreCase, cancellationToken);

            var newRates = new List<CurrenciesLiveRate>();

            foreach (var rate in liveRates)
            {
                if(!currencyIds.TryGetValue(rate.Code, out var currencyId)) continue;

                newRates.Add(new CurrenciesLiveRate
                { 
                    CurrencyId = currencyId, 
                    Date = rate.Date.ToDateTime(TimeOnly.MinValue),
                    Rate = rate.Rate
                });
            }

            await context.CurrenciesLiveRates.AddRangeAsync(newRates, cancellationToken);
            await context.SaveChangesAsync(cancellationToken);

            return newRates.Count;
        }
    }
}