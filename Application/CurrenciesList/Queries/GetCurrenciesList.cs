using System;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Appliaction.CurrenciesList.Queries;

public class GetCurrenciesList
{
    public class Query : IRequest<List<Currencies>> {}

    public class Handler(AppDbContext context) : IRequestHandler<Query, List<Currencies>>
    {
        public async Task<List<Currencies>> Handle(Query request, CancellationToken cancellationToken)
        {
            return await context.Currencies.ToListAsync(cancellationToken);
        }
    }
}