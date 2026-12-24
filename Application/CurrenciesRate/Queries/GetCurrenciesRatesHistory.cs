using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.CurrenciesRate.Queries;

public class GetCurrenciesRatesHistory
{
    public class Query : IRequest<List<CurrenciesRates>> {}

    public class Handler(AppDbContext context) : IRequestHandler<Query, List<CurrenciesRates>>
    {
        public async Task<List<CurrenciesRates>> Handle(Query request, CancellationToken cancellationToken)
        {
            List<CurrenciesRates> currenciesHistory = await context.CurrenciesRates.ToListAsync(cancellationToken);

            if(currenciesHistory.Count == 0) throw new Exception("Currencies history not found");

            return currenciesHistory;
        }
    }
}