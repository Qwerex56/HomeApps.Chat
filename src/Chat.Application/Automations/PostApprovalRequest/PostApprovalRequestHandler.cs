using System.Security.Cryptography;
using System.Text;
using Chat.Application.Abstractions;
using Chat.Application.Common;
using Chat.Domain.Assistant;
using Chat.Domain.Messages;
using FluentResults;
using HomeApps.BuildingBlocks.Application.Messaging;
using HomeApps.Plugins;

namespace Chat.Application.Automations.PostApprovalRequest;

/// <summary>
/// Only where the chat is switched on; elsewhere the Automations panel and the notification do. A newer request about the
/// same automation ends the older card, so nobody approves what is no longer there. A repeated message changes nothing.
/// </summary>
internal sealed class PostApprovalRequestHandler(
    IPluginEnablement enablement, IConversationRepository conversations, IMessageRepository messages, AfterCommit after,
    TimeProvider time) : ICommandHandler<PostApprovalRequestCommand>
{
    /// <summary>How JARVIS ends a summary he had to cut.</summary>
    private const string CutSummary = "(całość w panelu Automatyzacje)";

    public async Task<Result> Handle(PostApprovalRequestCommand command, CancellationToken cancellationToken)
    {
        if (!await enablement.IsEnabledAsync(command.HouseholdId, cancellationToken)
            || await conversations.FindHouseholdAsync(command.HouseholdId, cancellationToken) is not { } home)
        {
            return Result.Ok();
        }

        var requestId = RequestId(command);
        if (await messages.FindSentAsync(home.Id, Message.AssistantId, requestId, cancellationToken) is not null)
        {
            return Result.Ok();
        }

        await messages.CloseAsync(home, command.AutomationId, AssistantAction.Superseded, null, after, cancellationToken);
        var text = $"{command.AuthorName} prosi o włączenie automatyzacji „{command.Name}”: {command.Summary}";
        // Nobody approves with a click what the card does not show in full.
        var whole = text.Length <= MessageText.MaxLength && !command.Summary.EndsWith(CutSummary, StringComparison.Ordinal);
        var card = Message.AssistantCard(
            home, requestId, text,
            new AssistantAction(
                ApprovalCards.Cut($"Automatyzacja „{command.Name}”"), AssistantAction.NeedsApproval,
                $"/homes/{command.HouseholdId}/automations", command.AutomationId, null,
                whole ? command.RequestedAt : null),
            time);
        messages.Add(card);
        after.Signal(home, SignalNames.MessageSent,
            new { command.HouseholdId, ConversationId = home.Id, MessageId = card.Id, AuthorId = card.AuthorId });
        return Result.Ok();
    }

    private static Guid RequestId(PostApprovalRequestCommand command) =>
        new(SHA256.HashData(Encoding.UTF8.GetBytes($"{command.AutomationId:N}/{command.RequestedAt.UtcTicks}")).AsSpan(0, 16));
}
