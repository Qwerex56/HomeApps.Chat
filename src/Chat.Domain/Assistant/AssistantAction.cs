namespace Chat.Domain.Assistant;

/// <summary>
/// One line of JARVIS's action card under his message (jarvis-v1.md 5.4), as JARVIS reported it; the chat only shows it.
/// </summary>
/// <param name="Status">JARVIS's status: Done, Failed, NeedsConfirmation, Denied, Expired.</param>
/// <param name="ConfirmationId">Set while it waits for the person who asked: their click goes back to JARVIS with it.</param>
/// <param name="RequestedAt">
/// On an approval line: the request it shows, sent back with the decision. <c>null</c> when the card does not show the
/// whole automation, so it is decided in the Automations panel only.
/// </param>
public sealed record AssistantAction(
    string Description, string Status, string? Url, Guid? ConfirmationId, DateTimeOffset? ConfirmBy, DateTimeOffset? RequestedAt = null)
{
    public const int MaxDescriptionLength = 1000;

    public const string NeedsConfirmation = "NeedsConfirmation";

    /// <summary>
    /// The lines of an automation's approval card (household-events 2.27): its <see cref="ConfirmationId"/> is the
    /// automation's id, and any admin of the household decides, with no time limit.
    /// </summary>
    public const string NeedsApproval = "NeedsApproval";

    public const string Approved = "Approved";

    public const string Rejected = "Rejected";

    /// <summary>A newer request about the same automation took this one's place.</summary>
    public const string Superseded = "Superseded";

    public bool WaitsForApproval(Guid automationId) => Status == NeedsApproval && ConfirmationId == automationId;

    public bool Waits(DateTimeOffset now) => Status == NeedsConfirmation && ConfirmationId is not null && (ConfirmBy is null || ConfirmBy > now);
}
