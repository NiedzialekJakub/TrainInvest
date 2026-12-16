using System;
using Domain;
using Persistence;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Api.Controllers;

public class CurrenciesController(AppDbContext context) : BaseApiController
{
    [HttpGet]
    public async Task<ActionResult<List<Currencies>>> GetCurrencies()
    {
        return await context.Currencies.ToListAsync();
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