using Application.CurrenciesRate.Queries;
using Domain;
using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

public class CurrenciesHistoryController : BaseApiController
{
    [HttpGet("{id}")]
    public async Task<ActionResult<List<CurrenciesRates>>> GetCurrencyRateHistory(string id)
    {
        return await Mediator.Send(new GetCurrencyRateHistory.Query{Id = id});
    }

    [HttpGet]
    public async Task<ActionResult<List<CurrenciesRates>>> GetCurrenciesRatesHistory()
    {
        return await Mediator.Send(new GetCurrenciesRatesHistory.Query());
    }
}