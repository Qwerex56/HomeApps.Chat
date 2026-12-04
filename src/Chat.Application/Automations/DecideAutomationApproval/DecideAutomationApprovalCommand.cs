using HomeApps.BuildingBlocks.Application.Messaging;
using HomeApps.Plugins;

namespace Chat.Application.Automations.DecideAutomationApproval;

/// <summary>"Zatwierdź" / "Odrzuć" on an automation's card: admins of the household; JARVIS checks again and answers.</summary>
public sealed record DecideAutomationApprovalCommand(Guid HouseholdId, Guid MessageId, Guid AutomationId, bool Approve)
    : ICommand, IHouseholdRequest
{
    /// <summary>The manifest's permission whose lowest role is Admin.</summary>
    public string Permission => ChatPlugin.Moderate;
}
