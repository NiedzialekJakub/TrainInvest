using Application.CurrenciesLiveRates.Queries;
using Domain;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

public class CurrenciesLiveController : BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<List<CurrenciesLiveRate>>> GetLiveCurrencies()
    {
        return await Mediator.Send(new GetCurrenciesLiveRates.Query());
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<CurrenciesLiveRate>> GetLiveCurrency(string id)
    {
        return await Mediator.Send(new GetCurrencyLiveRate.Query{Id = id});
    }
}