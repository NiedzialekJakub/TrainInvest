using System;

namespace Domain;

public class Currencies
{
    public string Id {get; set;} = Guid.NewGuid().ToString();
    public required string Name {get; set;}
    public required string Shortcut {get; set;}
}