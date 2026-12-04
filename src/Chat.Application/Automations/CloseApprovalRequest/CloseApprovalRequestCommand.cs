using HomeApps.BuildingBlocks.Application.Messaging;

namespace Chat.Application.Automations.CloseApprovalRequest;

/// <summary><c>AutomationApprovalDecided</c>: the waiting card shows how it ended.</summary>
public sealed record CloseApprovalRequestCommand(Guid HouseholdId, Guid AutomationId, bool Approved, string? Reason) : ICommand;
