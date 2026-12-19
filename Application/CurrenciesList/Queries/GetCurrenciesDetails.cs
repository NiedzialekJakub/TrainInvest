using System;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;

namespace Application.CurrenciesList.Queries;

public class GetCurrenciesDetails
{
    public class Query : IRequest<Currencies>
    {
        public required string Id {get; set;}
    }

    public class Handler(AppDbContext context) : IRequestHandler<Query, Currencies>
    {
        public async Task<Currencies> Handle(Query request, CancellationToken cancellationToken)
        {
            var currency = await context.Currencies.FindAsync([request.Id], cancellationToken);

            if(currency == null) throw new Exception("Currency not found");

            return currency;
        }
    }
}