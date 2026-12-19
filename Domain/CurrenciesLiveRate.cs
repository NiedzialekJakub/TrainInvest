using System;

namespace Domain;

public class CurrenciesLiveRate
{
    public string Id {get; set;} = Guid.NewGuid().ToString();
    public required string CurrencyId {get; set;}
    public DateTime Date {get; set;}
    public double Rate {get; set;}
}