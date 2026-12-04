using HomeApps.BuildingBlocks.Application.Messaging;

namespace Chat.Application.Automations.PostApprovalRequest;

/// <summary><c>AutomationApprovalRequested</c>: JARVIS's card in "Dom" with "Zatwierdź" / "Odrzuć" (household-events 2.27).</summary>
public sealed record PostApprovalRequestCommand(
    Guid HouseholdId, Guid AutomationId, string AuthorName, string Name, string Summary, DateTimeOffset RequestedAt) : ICommand;
