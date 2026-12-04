using Chat.Application.Abstractions;
using Chat.Application.Common;
using Chat.Domain.Assistant;
using Chat.Domain.Conversations;

namespace Chat.Application.Automations;

internal static class ApprovalCards
{
    /// <summary>Gives every waiting line about the automation its new state and tells who reads the conversation.</summary>
    public static async Task CloseAsync(
        this IMessageRepository messages, Conversation conversation, Guid automationId, string status, string? reason,
        AfterCommit after, CancellationToken cancellationToken)
    {
        foreach (var card in await messages.ListAssistantCardsAsync(conversation.HouseholdId, cancellationToken))
        {
            if (card.Actions.FirstOrDefault(a => a.WaitsForApproval(automationId)) is not { } waiting)
            {
                continue;
            }

            card.UpdateAction(waiting with
            {
                Status = status,
                Description = string.IsNullOrWhiteSpace(reason) ? waiting.Description : Cut($"{waiting.Description}: {reason}"),
            });
            after.Signal(conversation, SignalNames.MessageEdited,
                new { conversation.HouseholdId, ConversationId = conversation.Id, MessageId = card.Id });
        }
    }

    public static string Cut(string text) => text.Length <= AssistantAction.MaxDescriptionLength ? text : text[..AssistantAction.MaxDescriptionLength];
}
