using System.Net;
using System.Net.Http.Json;
using Chat.Application.Common;
using Chat.Domain.Messages;
using HomeApps.Contracts.Events;
using MassTransit.Testing;

namespace Chat.Api.Tests;

/// <summary>household-events 2.27: an automation's card in "Dom": who decides, and how it ends.</summary>
public sealed class AutomationApprovalTests(ChatFactory factory) : IClassFixture<ChatFactory>
{
    [Fact]
    public async Task Only_an_admin_decides_on_the_card_and_it_shows_how_it_ended()
    {
        var h = await AHousehold.SwitchedOnAsync(factory);
        var home = await h.HomeAsync();
        var automation = Guid.NewGuid();
        await PublishAsync(Request(h, automation, factory.Time.GetUtcNow()));
        await PublishAsync(Request(h, automation, factory.Time.GetUtcNow().AddSeconds(1)));
        var cards = (await h.MessagesAsync(h.Member, home)).Where(m => m.AuthorKind == AuthorKind.Assistant).ToList();
        Assert.Equal(["Superseded", "NeedsApproval"], cards.Select(c => c.Actions[0].Status));
        var decide = $"{h.Api}/messages/{cards[1].Id}/automation-approvals/{automation}";

        var byMember = await h.As(h.Member).PostAsJsonAsync(decide, new { approve = true });
        var byAdmin = await h.As(h.Admin).PostAsJsonAsync(decide, new { approve = true });
        await PublishAsync(new AutomationApprovalDecided(automation, h.Id, true, h.Admin, null, factory.Time.GetUtcNow()));
        var late = await h.As(h.Admin).PostAsJsonAsync(decide, new { approve = false });

        Assert.Equal(HttpStatusCode.Forbidden, byMember.StatusCode);
        Assert.Equal(HttpStatusCode.Accepted, byAdmin.StatusCode);
        var sent = factory.Published.OfType<AutomationApprovalSubmitted>().Single(s => s.AutomationId == automation);
        Assert.Equal((h.Admin, true), (sent.DecidedByUserId, sent.Approved));
        Assert.Equal("assistant.not_waiting", await AHousehold.CodeOf(late));
        var now = (await h.MessagesAsync(h.Member, home)).Single(m => m.Id == cards[1].Id);
        Assert.Equal("Approved", now.Actions[0].Status);
    }

    private static AutomationApprovalRequested Request(AHousehold h, Guid automation, DateTimeOffset at) =>
        new(automation, h.Id, h.Member, "Ala", "Ogrzewanie", "gdy devices: device.state", [h.Admin], at);

    private async Task PublishAsync<T>(T message)
        where T : class
    {
        var before = factory.Harness.Consumed.Select<T>().Count();
        await factory.Harness.Bus.Publish(message);
        for (var i = 0; i < 100 && factory.Harness.Consumed.Select<T>().Count() == before; i++)
        {
            await Task.Delay(50);
        }

        Assert.Null(factory.Harness.Consumed.Select<T>().Last().Exception);
    }
}
