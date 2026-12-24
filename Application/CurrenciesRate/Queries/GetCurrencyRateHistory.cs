using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.CurrenciesRate.Queries;

public class GetCurrencyRateHistory
{
    public class Query : IRequest<List<CurrenciesRates>>
    {
        public required string Id {get; set;}
    }

    public class Handler(AppDbContext context) : IRequestHandler<Query, List<CurrenciesRates>>
    {
        public async Task<List<CurrenciesRates>> Handle(Query request, CancellationToken cancellationToken)
        {
            List<CurrenciesRates> currencyHistory = await context.CurrenciesRates
                .Where(c => c.CurrencyId == request.Id)
                .OrderBy(c => c.Date)
                .ToListAsync(cancellationToken);

            if(currencyHistory.Count == 0) throw new Exception("Currency history not found");

            return currencyHistory;
        }
    }
}