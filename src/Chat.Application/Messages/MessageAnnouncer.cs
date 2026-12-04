using Chat.Domain.Conversations;
using Chat.Domain.Messages;
using HomeApps.BuildingBlocks.Application.Abstractions;
using HomeApps.Chat.Contracts;

namespace Chat.Application.Messages;

/// <summary>
/// A person's new message for the HomeApps event bus: the household's conversation is the household's event, a room's or
/// a direct conversation's goes to each other participant as their own (the manifest's <c>events.publishes</c>).
/// </summary>
internal sealed class MessageAnnouncer(IEventBus events)
{
    public async Task AnnounceAsync(Conversation conversation, Message message, CancellationToken cancellationToken)
    {
        if (conversation.Kind == ConversationKind.Household)
        {
            await events.PublishAsync(
                new MessagePosted(message.Id, conversation.HouseholdId, conversation.Id, message.AuthorId, message.SentAt), cancellationToken);
            return;
        }

        foreach (var recipient in conversation.Participants.Select(p => p.UserId).Where(id => id != message.AuthorId).Distinct())
        {
            await events.PublishAsync(
                new MessageReceived(message.Id, conversation.HouseholdId, conversation.Id, recipient, message.AuthorId, message.SentAt),
                cancellationToken);
        }
    }
}
