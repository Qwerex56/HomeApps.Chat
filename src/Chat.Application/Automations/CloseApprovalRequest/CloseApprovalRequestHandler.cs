using Chat.Application.Abstractions;
using Chat.Application.Common;
using Chat.Domain.Assistant;
using FluentResults;
using HomeApps.BuildingBlocks.Application.Messaging;

namespace Chat.Application.Automations.CloseApprovalRequest;

internal sealed class CloseApprovalRequestHandler(IConversationRepository conversations, IMessageRepository messages, AfterCommit after)
    : ICommandHandler<CloseApprovalRequestCommand>
{
    public async Task<Result> Handle(CloseApprovalRequestCommand command, CancellationToken cancellationToken)
    {
        if (await conversations.FindHouseholdAsync(command.HouseholdId, cancellationToken) is { } home)
        {
            await messages.CloseAsync(
                home, command.AutomationId, command.Approved ? AssistantAction.Approved : AssistantAction.Rejected, command.Reason,
                after, cancellationToken);
        }

        return Result.Ok();
    }
}
