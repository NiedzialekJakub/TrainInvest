using System;
using Domain;
using Microsoft.AspNetCore.Mvc;
using Appliaction.CurrenciesList.Queries;
using MediatR;

namespace Api.Controllers;

public class CurrenciesController() : BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<List<Currencies>>> GetCurrencies()
    {
        return await Mediator.Send(new GetCurrenciesList.Query());
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Currencies>> GetCurrency(string id)
    {
        return await Mediator.Send(new GetCurrenciesDetails.Query{Id = id});
    }
}