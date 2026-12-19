using System;
using Domain; 
using Microsoft.EntityFrameworkCore;  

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
            new Currencies { Name = "Singapore dollar", Shortcut = "SGD" },
            new Currencies { Name = "Thai baht", Shortcut = "THB" },
            new Currencies { Name = "Hong Kong dollar", Shortcut = "HKD" },
            new Currencies { Name = "Ukrainian hryvnia", Shortcut = "UAH" },
            new Currencies { Name = "Icelandic krona", Shortcut = "ISK" },
            new Currencies { Name = "Romanian leu", Shortcut = "RON" },
            new Currencies { Name = "Turkish lira", Shortcut = "TRY" },
            new Currencies { Name = "Israeli new shekel", Shortcut = "ILS" },
            new Currencies { Name = "Chilean peso", Shortcut = "CLP" },
            new Currencies { Name = "Philippine peso", Shortcut = "PHP" },
            new Currencies { Name = "Mexican peso", Shortcut = "MXN" },
            new Currencies { Name = "South African rand", Shortcut = "ZAR" },
            new Currencies { Name = "Brazilian real", Shortcut = "BRL" },
            new Currencies { Name = "Malaysian ringgit", Shortcut = "MYR" },
            new Currencies { Name = "Indonesian rupiah", Shortcut = "IDR" },
            new Currencies { Name = "Indian rupee", Shortcut = "INR" },
            new Currencies { Name = "South Korean won", Shortcut = "KRW" },
            new Currencies { Name = "Special Drawing Rights (IMF)", Shortcut = "XDR" }
        };

        var existing = (await context.Currencies
                .Select(c => c.Shortcut)
                .ToListAsync())
            .ToHashSet(StringComparer.OrdinalIgnoreCase);

        var missing = currencies.Where(c => !existing.Contains(c.Shortcut)).ToList();

        if (missing.Count == 0) return;
        await context.Currencies.AddRangeAsync(currencies);
        await context.SaveChangesAsync();
    }
}