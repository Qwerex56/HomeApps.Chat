using Chat.Application.Automations.CloseApprovalRequest;
using Chat.Application.Automations.PostApprovalRequest;
using Chat.Infrastructure.Households;
using HomeApps.Contracts.Events;
using MassTransit;
using MediatR;

namespace Chat.Infrastructure.Messaging;

/// <summary>household-events 2.27: JARVIS's automation approval requests and their ends. Public for MassTransit's scan.</summary>
public sealed class AutomationApprovalConsumer(ISender sender) : IConsumer<AutomationApprovalRequested>, IConsumer<AutomationApprovalDecided>
{
    public async Task Consume(ConsumeContext<AutomationApprovalRequested> context)
    {
        ArgumentNullException.ThrowIfNull(context);
        var m = context.Message;
        Failed.ThrowIf(
            await sender.Send(
                new PostApprovalRequestCommand(m.HouseholdId, m.AutomationId, m.AuthorName, m.Name, m.Summary, m.RequestedAt),
                context.CancellationToken),
            m);
    }

    public async Task Consume(ConsumeContext<AutomationApprovalDecided> context)
    {
        ArgumentNullException.ThrowIfNull(context);
        var m = context.Message;
        Failed.ThrowIf(
            await sender.Send(new CloseApprovalRequestCommand(m.HouseholdId, m.AutomationId, m.Approved, m.Reason), context.CancellationToken),
            m);
    }
}
