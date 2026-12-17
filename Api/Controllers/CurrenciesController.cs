using System;
using Domain;
using Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Appliaction.CurrenciesList.Queries;
using MediatR;

namespace Api.Controllers;

public class CurrenciesController(AppDbContext context, IMediator mediator) : BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<List<Currencies>>> GetCurrencies()
    {
        return await mediator.Send(new GetCurrenciesList.Query());
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Currencies>> GetCurrency(string id)
    {
        var currency = await context.Currencies.FindAsync(id);
        if (currency == null)
        {
            return NotFound();
        }
        return currency;
    }
}