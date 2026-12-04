using Chat.Application.Abstractions;
using Chat.Application.Common;
using Chat.Domain.Common;
using Chat.Domain.Messages;
using FluentResults;
using HomeApps.BuildingBlocks.Application.Abstractions;
using HomeApps.BuildingBlocks.Application.Messaging;
using HomeApps.Contracts.Events;

namespace Chat.Application.Automations.DecideAutomationApproval;

internal sealed class DecideAutomationApprovalHandler(
    IMessageRepository messages, IConversationRepository conversations, Actors actors, IEventBus events)
    : ICommandHandler<DecideAutomationApprovalCommand>
{
    public async Task<Result> Handle(DecideAutomationApprovalCommand command, CancellationToken cancellationToken)
    {
        var actor = await actors.GetAsync(command.HouseholdId, cancellationToken);
        var found = await messages.FindReadableAsync(conversations, command.HouseholdId, command.MessageId, actor, cancellationToken);
        if (found.IsFailed)
        {
            return found.ToResult();
        }

        var card = found.Value.Message;
        var requestedAt = card.Actions.FirstOrDefault(a => a.WaitsForApproval(command.AutomationId))?.RequestedAt;
        if (card.AuthorKind != AuthorKind.Assistant || requestedAt is not { } shown)
        {
            return Result.Fail(ChatErrors.AssistantActionNotWaiting);
        }

        await events.PublishAsync(
            new AutomationApprovalSubmitted(
                command.AutomationId, command.HouseholdId, actor.UserId, command.Approve, null, shown),
            cancellationToken);
        return Result.Ok();
    }
}
