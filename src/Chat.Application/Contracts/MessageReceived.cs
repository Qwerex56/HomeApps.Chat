namespace HomeApps.Chat.Contracts;

/// <summary>
/// A message in a room or a direct conversation, one per participant except its author: <see cref="UserId"/> is the
/// recipient, so on the HomeApps event bus it is that person's own event and nobody else learns of it.
/// </summary>
public sealed record MessageReceived(
    Guid MessageId,
    Guid HouseholdId,
    Guid ConversationId,
    Guid UserId,
    Guid AuthorId,
    DateTimeOffset ReceivedAt) : HomeApps.Contracts.IIntegrationEvent;
