using System;
using Domain;   

namespace Persistence;

public class DbInitializer
{
    public static async Task SeedData(AppDbContext context)
    {
        if(context.Currencies.Any())
        {
            return;
        }

        var currencies = new List<Currencies>
        {
            new Currencies { Name = "Euro", Shortcut = "EUR" },
            new Currencies { Name = "US dollar", Shortcut = "USD" },
            new Currencies { Name = "British pound", Shortcut = "GBP" },
            new Currencies { Name = "Swiss franc", Shortcut = "CHF" },
            new Currencies { Name = "Japanese yen", Shortcut = "JPY" },
            new Currencies { Name = "Chinese yuan", Shortcut = "CNY" },
            new Currencies { Name = "Canadian dollar", Shortcut = "CAD" },
            new Currencies { Name = "Australian dollar", Shortcut = "AUD" },
            new Currencies { Name = "Swedish krona", Shortcut = "SEK" },
            new Currencies { Name = "Norwegian krone", Shortcut = "NOK" },
            new Currencies { Name = "Danish krone", Shortcut = "DKK" },
            new Currencies { Name = "Czech koruna", Shortcut = "CZK" },
            new Currencies { Name = "Hungarian forint", Shortcut = "HUF" },
            new Currencies { Name = "New Zealand dollar", Shortcut = "NZD" },
            new Currencies { Name = "Singapore dollar", Shortcut = "SGD" }
        };
        await context.Currencies.AddRangeAsync(currencies);
        await context.SaveChangesAsync();
    }
}