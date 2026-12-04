using Chat.Domain.Assistant;
using Chat.Domain.Attachments;
using Chat.Domain.Common;
using Chat.Domain.Conversations;
using FluentResults;

namespace Chat.Domain.Messages;

/// <summary>
/// One message in a conversation (plan section 2): Markdown text, photos and videos, or both. Its conversation decides who
/// reads and writes; the message adds the rules about its author. Ids are UUIDv7, so they sort by time.
/// </summary>
public sealed class Message
{
    /// <summary>C2: at most 10 photos and videos in one message.</summary>
    public const int MaxAttachments = 10;

    private readonly List<Guid> _attachmentIds = [];
    private readonly List<Reaction> _reactions = [];
    private readonly List<AssistantAction> _actions = [];

    private Message() { }

    private Message(Guid id, Conversation conversation, Guid authorId, MessageText? text, Guid? replyToId, Guid clientMessageId,
        SentVia via, DateTimeOffset now)
    {
        Id = id;
        ConversationId = conversation.Id;
        HouseholdId = conversation.HouseholdId;
        AuthorId = authorId;
        Text = text;
        ReplyToId = replyToId;
        ClientMessageId = clientMessageId;
        SentVia = via;
        SentAt = now;
        MentionsAssistant = AssistantMention.In(text?.Value);
    }

    public Guid Id { get; private set; }

    public Guid ConversationId { get; private set; }

    public Guid HouseholdId { get; private set; }

    /// <summary>A person's id, or <see cref="AssistantId"/> for JARVIS.</summary>
    public Guid AuthorId { get; private set; }

    public AuthorKind AuthorKind { get; private set; }

    /// <summary><c>@Jarvis</c> in the text as sent (<see cref="AssistantMention"/>).</summary>
    public bool MentionsAssistant { get; private set; }

    /// <summary><c>null</c> for photos without words, and for a deleted message.</summary>
    public MessageText? Text { get; private set; }

    /// <summary>The message this one answers, from the same conversation. It may be deleted or too old for a guest by now.</summary>
    public Guid? ReplyToId { get; private set; }

    /// <summary>Chosen by the sender's device: sending again after a lost answer finds this message instead of a copy.</summary>
    public Guid ClientMessageId { get; private set; }

    public SentVia SentVia { get; private set; }

    public MessageEncryption Encryption { get; private set; }

    public DateTimeOffset SentAt { get; private set; }

    /// <summary>Shown as "(edytowano)" (C6).</summary>
    public DateTimeOffset? EditedAt { get; private set; }

    /// <summary>Shown as "Wiadomość usunięta"; the text, files and reactions are gone.</summary>
    public DateTimeOffset? DeletedAt { get; private set; }

    public IReadOnlyList<Guid> AttachmentIds => _attachmentIds;

    public IReadOnlyList<Reaction> Reactions => _reactions;

    /// <summary>JARVIS's action card; empty for people's messages.</summary>
    public IReadOnlyList<AssistantAction> Actions => _actions;

    public bool IsDeleted => DeletedAt is not null;

    /// <summary>
    /// Writes into <paramref name="conversation"/>: text, attachments or both, perhaps answering another message. The
    /// attachments must be the author's own and ready; they become part of the message.
    /// </summary>
    public static Result<Message> Send(
        Conversation conversation,
        Actor actor,
        string? text,
        IReadOnlyList<Attachment> attachments,
        Message? replyTo,
        Guid clientMessageId,
        SentVia via,
        TimeProvider time)
    {
        ArgumentNullException.ThrowIfNull(conversation);
        ArgumentNullException.ThrowIfNull(actor);
        ArgumentNullException.ThrowIfNull(attachments);
        ArgumentNullException.ThrowIfNull(time);
        if (clientMessageId == Guid.Empty)
        {
            throw new ArgumentException("The client message id cannot be empty.", nameof(clientMessageId));
        }

        var allowed = conversation.CanWrite(actor);
        if (allowed.IsFailed)
        {
            return allowed.ToResult<Message>();
        }

        var validText = MessageText.Create(text);
        if (validText.IsFailed)
        {
            return validText.ToResult<Message>();
        }

        var files = attachments.DistinctBy(a => a.Id).ToList();
        if (validText.Value is null && files.Count == 0)
        {
            return Result.Fail<Message>(ChatErrors.MessageEmpty);
        }

        if (files.Count > MaxAttachments)
        {
            return Result.Fail<Message>(ChatErrors.TooManyAttachments);
        }

        if (replyTo is not null && (replyTo.ConversationId != conversation.Id || !replyTo.IsVisibleFrom(conversation.ReadsFrom(actor))))
        {
            return Result.Fail<Message>(ChatErrors.ReplyInvalid);
        }

        var attachable = Result.Merge(files.Select(f => f.CanAttach(conversation.HouseholdId, actor)).ToArray());
        if (attachable.IsFailed)
        {
            return attachable.ToResult<Message>();
        }

        var now = time.GetUtcNow();
        var message = new Message(Guid.CreateVersion7(now), conversation, actor.UserId, validText.Value, replyTo?.Id, clientMessageId, via, now);
        foreach (var file in files)
        {
            file.AttachTo(message.Id, conversation.HouseholdId, actor);
            message._attachmentIds.Add(file.Id);
        }

        conversation.MessageArrived(now);
        return message;
    }

    /// <summary>JARVIS's author id in every conversation: he is not a person and not a member.</summary>
    public static readonly Guid AssistantId = Guid.Empty;

    /// <summary>
    /// Whether this message asks JARVIS (jarvis-v1.md 5.1): it mentions him or answers one of his messages. Never in a
    /// direct conversation, and never a message written through MCP, so JARVIS cannot wake himself.
    /// </summary>
    public bool AsksAssistant(Conversation conversation, Message? replyTo)
    {
        ArgumentNullException.ThrowIfNull(conversation);
        return AuthorKind == AuthorKind.Person
            && SentVia == SentVia.App
            && conversation.Kind != ConversationKind.Direct
            && (MentionsAssistant || replyTo?.AuthorKind == AuthorKind.Assistant);
    }

    /// <summary>
    /// JARVIS answers <paramref name="asked"/> in its conversation, with his action card. His client id is the
    /// invocation's, so a repeated answer finds this message. Too long or odd text is cut, never refused.
    /// </summary>
    public static Message FromAssistant(
        Conversation conversation, Message asked, Guid invocationId, string text, IEnumerable<AssistantAction> actions, TimeProvider time)
    {
        ArgumentNullException.ThrowIfNull(conversation);
        ArgumentNullException.ThrowIfNull(asked);
        ArgumentNullException.ThrowIfNull(actions);
        ArgumentNullException.ThrowIfNull(time);
        var validText = AssistantText(text);
        var now = time.GetUtcNow();
        var message = new Message(Guid.CreateVersion7(now), conversation, AssistantId, validText, asked.Id, invocationId, SentVia.App, now)
        {
            AuthorKind = AuthorKind.Assistant,
            MentionsAssistant = false,
        };
        message._actions.AddRange(actions);
        conversation.MessageArrived(now);
        return message;
    }

    /// <summary>
    /// A card JARVIS posts on his own, answering nobody: a request to approve an automation (household-events 2.27).
    /// <paramref name="requestId"/> is his client id, so a repeated request finds this message.
    /// </summary>
    public static Message AssistantCard(Conversation conversation, Guid requestId, string text, AssistantAction action, TimeProvider time)
    {
        ArgumentNullException.ThrowIfNull(conversation);
        ArgumentNullException.ThrowIfNull(action);
        ArgumentNullException.ThrowIfNull(time);
        var now = time.GetUtcNow();
        var message = new Message(Guid.CreateVersion7(now), conversation, AssistantId, AssistantText(text), null, requestId, SentVia.App, now)
        {
            AuthorKind = AuthorKind.Assistant,
            MentionsAssistant = false,
        };
        message._actions.Add(action);
        conversation.MessageArrived(now);
        return message;
    }

    /// <summary>The card line JARVIS updated after a decision; <c>false</c> when this message has no such line.</summary>
    public bool UpdateAction(AssistantAction action)
    {
        ArgumentNullException.ThrowIfNull(action);
        var index = _actions.FindIndex(a => a.ConfirmationId is not null && a.ConfirmationId == action.ConfirmationId);
        if (index < 0)
        {
            return false;
        }

        _actions[index] = action;
        return true;
    }

    /// <summary>Whether someone who sees the conversation from <paramref name="readsFrom"/> on sees this message (C3).</summary>
    public bool IsVisibleFrom(DateTimeOffset? readsFrom) => readsFrom is null || SentAt >= readsFrom;

    /// <summary>The author changes the text any time (C6); attachments stay as they were.</summary>
    public Result Edit(Conversation conversation, Actor actor, string? text, TimeProvider time)
    {
        ArgumentNullException.ThrowIfNull(time);
        var allowed = CanChange(conversation, actor);
        if (allowed.IsFailed)
        {
            return allowed;
        }

        if (AuthorId != actor.UserId)
        {
            return Result.Fail(ChatErrors.NotAuthor);
        }

        var validText = MessageText.Create(text);
        if (validText.IsFailed)
        {
            return validText.ToResult();
        }

        if (validText.Value is null && _attachmentIds.Count == 0)
        {
            return Result.Fail(ChatErrors.MessageEmpty);
        }

        if (validText.Value?.Value != Text?.Value)
        {
            Text = validText.Value;
            EditedAt = time.GetUtcNow();
        }

        return Result.Ok();
    }

    /// <summary>
    /// The author deletes their message any time; a moderator deletes anyone's in the household's conversation, never
    /// in rooms or direct ones (C6). What stays is "Wiadomość usunięta". Returns the attachments whose files must go.
    /// </summary>
    public Result<IReadOnlyList<Guid>> Delete(Conversation conversation, Actor actor, TimeProvider time)
    {
        ArgumentNullException.ThrowIfNull(conversation);
        ArgumentNullException.ThrowIfNull(time);
        var allowed = CanSee(conversation, actor);
        if (allowed.IsFailed)
        {
            return allowed.ToResult<IReadOnlyList<Guid>>();
        }

        var moderates = actor.Moderates && conversation.Kind == ConversationKind.Household;
        if (AuthorId != actor.UserId && !moderates)
        {
            return Result.Fail<IReadOnlyList<Guid>>(ChatErrors.NotAuthor);
        }

        if (IsDeleted)
        {
            return Result.Fail<IReadOnlyList<Guid>>(ChatErrors.MessageDeleted);
        }

        if (conversation.IsArchived)
        {
            return Result.Fail<IReadOnlyList<Guid>>(ChatErrors.ConversationArchived);
        }

        return Clear(time);
    }

    /// <summary>The author's account was erased (<c>UserErased</c>, C5): text and files go, "Wiadomość usunięta" stays.</summary>
    public IReadOnlyList<Guid> AuthorErased(TimeProvider time)
    {
        ArgumentNullException.ThrowIfNull(time);
        return IsDeleted ? [] : Clear(time);
    }

    /// <summary>One emoji per person once; giving it again changes nothing.</summary>
    public Result React(Conversation conversation, Actor actor, string? emoji, TimeProvider time)
    {
        ArgumentNullException.ThrowIfNull(time);
        var allowed = CanChange(conversation, actor);
        if (allowed.IsFailed)
        {
            return allowed;
        }

        if (!Emoji.IsValid(emoji))
        {
            return Result.Fail(ChatErrors.ReactionInvalid);
        }

        if (!_reactions.Any(r => r.UserId == actor.UserId && r.Emoji == emoji))
        {
            _reactions.Add(new Reaction(emoji!, actor.UserId, time.GetUtcNow()));
        }

        return Result.Ok();
    }

    public Result Unreact(Conversation conversation, Actor actor, string? emoji)
    {
        var allowed = CanChange(conversation, actor);
        if (allowed.IsFailed)
        {
            return allowed;
        }

        _reactions.RemoveAll(r => r.UserId == actor.UserId && r.Emoji == emoji);
        return Result.Ok();
    }

    /// <summary>An erased account's reactions disappear from everyone's messages (C5).</summary>
    public void RemoveReactionsOf(Guid userId) => _reactions.RemoveAll(r => r.UserId == userId);

    private static MessageText? AssistantText(string? text)
    {
        var clean = new string([.. (text ?? string.Empty).Where(c => !char.IsControl(c) || c is '\n' or '\t')]);
        if (clean.Length > MessageText.MaxLength)
        {
            clean = clean[..(MessageText.MaxLength - 1)] + "…";
        }

        return MessageText.Create(clean).ValueOrDefault;
    }

    private Result CanSee(Conversation conversation, Actor actor)
    {
        ArgumentNullException.ThrowIfNull(conversation);
        ArgumentNullException.ThrowIfNull(actor);
        if (conversation.Id != ConversationId)
        {
            throw new ArgumentException("The message belongs to another conversation.", nameof(conversation));
        }

        var readable = conversation.CanRead(actor);
        if (readable.IsFailed)
        {
            return readable;
        }

        return IsVisibleFrom(conversation.ReadsFrom(actor)) ? Result.Ok() : Result.Fail(ChatErrors.MessageNotFound);
    }

    private Result CanChange(Conversation conversation, Actor actor)
    {
        var visible = CanSee(conversation, actor);
        if (visible.IsFailed)
        {
            return visible;
        }

        var writable = conversation.CanWrite(actor);
        if (writable.IsFailed)
        {
            return writable;
        }

        return IsDeleted ? Result.Fail(ChatErrors.MessageDeleted) : Result.Ok();
    }

    private List<Guid> Clear(TimeProvider time)
    {
        var files = _attachmentIds.ToList();
        Text = null;
        _attachmentIds.Clear();
        _reactions.Clear();
        DeletedAt = time.GetUtcNow();
        return files;
    }
}
