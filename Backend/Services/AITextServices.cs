// Services/AiTextService.cs
using System.Net.Http.Json;
using System.Text.Json;

namespace Backend.Services;

public class AiTextService(IHttpClientFactory httpClientFactory)
{
    public async Task<string?> CompleteAsync(string prompt, int maxTokens = 400)
    {
        var client = httpClientFactory.CreateClient("anthropic");

        var body = new
        {
            model = "claude-haiku-5-5",
            max_tokens = maxTokens,
            messages = new[] { new { role = "user", content = prompt } }
        };

        var response = await client.PostAsJsonAsync("v1/messages", body);
        if (!response.IsSuccessStatusCode)
            return null;

        using var doc = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        return doc.RootElement
            .GetProperty("content")[0]
            .GetProperty("text")
            .GetString();
    }
}