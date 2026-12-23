using Domain;
using MediatR;
using Persistence;

namespace Application.CurrenciesLiveRates.Queries;

public class GetCurrencyLiveRate
{
    public class Query : IRequest<CurrenciesLiveRate>
    {
        public required string Id {get; set;}
    }

    public class Handler(AppDbContext context) : IRequestHandler<Query, CurrenciesLiveRate>
    {
        public async Task<CurrenciesLiveRate> Handle(Query request, CancellationToken cancellationToken)
        {
            var currencyLiveRate = await context.CurrenciesLiveRates.FindAsync([request.Id], cancellationToken);

            if(currencyLiveRate == null) throw new Exception("Live Rate not found");

            return currencyLiveRate;
        }
    }
}