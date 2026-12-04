namespace HomeApps.Chat.Contracts;

/// <summary>
/// A person wrote in the household's conversation "Dom". Ids only: on the HomeApps event bus (3.1+) it is the household's
/// event, and a listener reads the message with its own rights (a guest sees it only from joining).
/// </summary>
public sealed record MessagePosted(
    Guid MessageId,
    Guid HouseholdId,
    Guid ConversationId,
    Guid AuthorId,
    DateTimeOffset PostedAt) : HomeApps.Contracts.IIntegrationEvent;
