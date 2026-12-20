// Controllers/ReportsController.cs
using System.Text.Json;
using Backend.Models;
using Backend.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Data;
namespace Backend.Controllers;

[Route("api/[controller]")]
[ApiController]
public class ReportsController(ApplicationDbContext context, AiTextService ai) : ControllerBase
{
    // GET api/Reports/summary?days=7
    [HttpGet("summary")]
    public async Task<IActionResult> GetSummary([FromQuery] int days = 7)
    {
        if (days < 1 || days > 365)
            return BadRequest("days must be between 1 and 365.");

        var cutoff = DateOnly.FromDateTime(DateTime.Today).AddDays(-days);

        // Load the rows, then aggregate in memory. Quantity is a string column,
        // so it's parsed here rather than in SQL.
        var requests = await context.BloodRequests
            .Where(r => r.RequestDate >= cutoff)
            .ToListAsync();

        var stats = new
        {
            periodDays = days,
            total = requests.Count,
            totalUnits = requests.Sum(r => int.TryParse(r.Quantity, out var q) ? q : 0),
            byStatus = requests
                .GroupBy(r => r.RequestStatus ?? "Unknown")
                .ToDictionary(g => g.Key, g => g.Count()),
            byUrgency = requests
                .GroupBy(r => r.Urgency ?? "Unknown")
                .ToDictionary(g => g.Key, g => g.Count()),
            byBloodType = requests
                .GroupBy(r => r.BloodType ?? "Unknown")
                .ToDictionary(g => g.Key, g => g.Count()),
        };

        if (requests.Count == 0)
            return Ok(new { stats, summary = "No requests in this period." });

        // Only aggregated numbers are sent to the AI. No names, emails, or phone numbers.
        var prompt = $"""
            You are writing a short operations report for a blood donation admin.
            Use ONLY the figures in the data below. Do not invent or estimate any numbers.
            Write three short paragraphs: an overview, notable patterns (such as high-demand
            blood types or urgency trends), and one suggested action for the admin.
            Keep it under 150 words and use plain language.

            Data (JSON):
            {JsonSerializer.Serialize(stats)}
            """;

        var summary = await ai.CompleteAsync(prompt, maxTokens: 400);

        return Ok(new
        {
            stats,
            summary = summary ?? "."
        });
    }

    // GET api/Reports/duplicates?days=7
    // Two requests are flagged when they share a blood type, share an email or phone,
    // and were submitted within `days` of each other.
    [HttpGet("duplicates")]
    public async Task<IActionResult> GetDuplicates([FromQuery] int days = 7)
    {
        if (days < 1 || days > 365)
            return BadRequest("days must be between 1 and 365.");

        var requests = await context.BloodRequests
            .Where(r => r.RequestDate != null)
            .OrderBy(r => r.RequestDate)
            .ToListAsync();

        var matches = new List<object>();

        for (int i = 0; i < requests.Count; i++)
        {
            for (int j = i + 1; j < requests.Count; j++)
            {
                var a = requests[i];
                var b = requests[j];

                if (a.BloodType != b.BloodType)
                    continue;

                var emailA = Normalize(a.Email);
                var emailB = Normalize(b.Email);
                var phoneA = Normalize(a.Phone);
                var phoneB = Normalize(b.Phone);

                bool sameEmail = emailA != null && emailA == emailB;
                bool samePhone = phoneA != null && phoneA == phoneB;
                if (!sameEmail && !samePhone)
                    continue;

                var gap = Math.Abs(a.RequestDate!.Value.DayNumber - b.RequestDate!.Value.DayNumber);
                if (gap > days)
                    continue;

                matches.Add(new
                {
                    first = new { a.BloodRequestId, a.Name, a.BloodType, a.Quantity, a.RequestDate, a.RequestStatus },
                    second = new { b.BloodRequestId, b.Name, b.BloodType, b.Quantity, b.RequestDate, b.RequestStatus },
                    matchedBy = sameEmail ? "email" : "phone",
                    daysApart = gap
                });
            }
        }

        return Ok(new { windowDays = days, count = matches.Count, matches });
    }

    // Lowercase letters and digits only, so "+977 98-1275" matches "9812755".
    private static string? Normalize(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
            return null;

        return new string(value.Where(char.IsLetterOrDigit).ToArray()).ToLowerInvariant();
    }
}