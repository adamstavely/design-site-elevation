::: hero
eyebrow: Pattern · Core
title: Delete and undo
description: Let people change their minds. Ask first only when they can’t.
spot: patterns/delete-undo
reading-time: auto
:::

::: key-points
- Undo first. Ask only when you can’t undo
- Name the thing, and how many
- Make the button say what it does
:::

## Four ways, from light to strong

Use the lightest one that’s enough. Too many questions, and people stop reading them.[^confirm]

::: cards 2 fit
### Undo | success: Small things
<MessageExample kind="toast" icon="trash-2" title="Note deleted" action="Undo" />

Just do it, and let them take it back

### Trash | accent: Most things
<TrashList />

It’s out of the way, and safe for 30 days

### Ask first | warning: Can’t undo
<MessageExample kind="dialog" title="Delete 12 permits?" text="They’ll be gone for everyone on your team." action="Delete 12 permits" cancel="Keep them" danger />

It can’t be put back, or it affects others[^confirm]

### Type its name | danger: Huge
<TypeItsName />

Something huge, and it happens once a year[^confirm]
:::

## Which one?

::: questions Which one?
1. Can it be put back? | Yes: use Undo or Trash | No: go on
2. Does it take other things or people with it? | Yes: ask, and count them | No: ask, and name it
3. Would losing it stop work for days? | Yes: have them type its name | No: asking is enough
:::

::: info {landmark} Some things must be kept
Federal records can only be destroyed on an approved schedule.[^pii] Ask your records officer before you add a delete button.
:::

## What are you deleting?

| Thing | Do this | Say |
| --- | --- | --- |
| A note or a draft | Undo | “Note deleted. Undo” |
| A permit or a file | Trash, for 30 days | “Moved to Trash. Undo” |
| Many at once | Trash, and undo them all together | “12 permits moved to Trash. Undo” |
| Something others use | Ask, and say who it affects[^confirm] | “Delete this form? 8 people use it” |
| Someone’s access | Ask, and say it’s only access | “Remove Alex from Parks?” |
| An account or workspace | Type its name[^confirm] | “Type Parks to confirm” |
| A federal record | No delete button[^pii] | “Kept until 2033” |

## Anatomy of a good question

::: annotated A question before deleting
<DeleteQuestion />

1. What, and how many: The real number, or its name
2. What happens next: Who else it affects, and whether it can be undone
3. The safe way out: Says what it does. The keyboard starts here
4. The same words: The button repeats the question. Never “Yes” or “OK”[^confirm]
:::

## Words that work

::: swaps words
- “Are you sure?” | “Delete 12 permits?”
- “Yes” and “No” | “Delete permit” and “Keep it”
- “This action is irreversible” | “You can’t undo this”
- “Item removed” | “Fence permit deleted. Undo”
- “Purge”, “destroy”, “kill” | “Delete”
:::

## Make undo work

::: rows Make undo work
- {timer} Give them time | Ten seconds, longer than other messages. If the message goes and there’s no other way to undo, that’s a time limit[^timing]
- {trash-2} Have a second way | Trash, or “Recently deleted”, for when the message is gone
- {undo-2} Put it back whole | The same place, the same name, the same people
- {layers} Undo one, or all | After deleting 12, one press brings back 12
:::

## Delete, remove or archive?

Different things. Pick one word for each, and use it everywhere.

| Word | What happens | Example |
| --- | --- | --- |
| Delete | It stops existing | “Delete draft” |
| Remove | It still exists somewhere else | “Remove Alex from this team” |
| Archive | It’s put away, and you can find it | “Archive last year’s permits” |
| Clear | A box is emptied | “Clear search” |

## Where the button goes

::: do
<DeleteAndSave apart />

Keep it apart from Save, and quieter.
:::
::: dont
<DeleteAndSave />

Put them side by side, in the same style.
:::

## Make it work for everyone

::: everyone
- {focus} Start on the safe button | In a question about deleting, focus starts on “Keep it”[^modal]
- {volume-2} Say what happened | “Fence permit deleted. Undo is available”[^status]
- {corner-down-left} Know where to go next | When a row goes, move to the next one, not the top of the page
- {keyboard} Reach Undo without a mouse | And let Ctrl Z work, too
:::

## Before you ship

::: checklist Delete and undo checklist
- [ ] Everything that can be undone, is
- [ ] Every question names the thing and the number
- [ ] No button says “Yes” or “OK”
- [ ] There’s a second way to undo when the message goes
- [ ] The records officer has agreed
- [ ] You’ve tried deleting the last one in a list
:::

## Sources

::: related aside
- /patterns/feedback
- /ai/safe-exploration
- /patterns/error-handling
- /guidelines/privacy
:::

[^confirm]: Nielsen Norman Group, "Confirmation Dialogs Can Prevent User Errors, If Not Overused".
  https://www.nngroup.com/articles/confirmation-dialog/
  {accessed 2026-12-30}
[^pii]: NIST, "SP 800-122, Guide to Protecting the Confidentiality of Personally Identifiable Information".
  https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-122.pdf
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
[^modal]: W3C, "ARIA Authoring Practices: Dialog (Modal) Pattern".
  https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
