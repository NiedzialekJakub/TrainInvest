namespace Appliaction.Interfaces;

public record ExternalRate(string Code, DateOnly Date, double Rate);

public interface INbpClient
{
    Task<List<ExternalRate>> GetLastTablesAsync(int count, CancellationToken ct);
}