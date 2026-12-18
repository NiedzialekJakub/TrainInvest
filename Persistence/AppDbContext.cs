using System;
using Domain;
using Microsoft.EntityFrameworkCore;

namespace Persistence;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public required DbSet<Currencies> Currencies { get; set; }
    public required DbSet<CurrenciesRates> CurrenciesRates {get; set;}
    public required DbSet<CurrenciesLiveRate> CurrenciesLiveRates {get; set;}
}