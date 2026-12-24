using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.CurrenciesLiveRates.Queries;

public class GetCurrenciesLiveRates
{
    public class Query : IRequest<List<CurrenciesLiveRate>> {}

    public class Handler(AppDbContext context) : IRequestHandler<Query, List<CurrenciesLiveRate>>
    {
        public async Task<List<CurrenciesLiveRate>> Handle(Query request, CancellationToken cancellationToken)
        {
            return await context.CurrenciesLiveRates.ToListAsync(cancellationToken);
        }
    }
}