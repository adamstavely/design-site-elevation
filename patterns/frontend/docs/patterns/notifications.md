::: hero
eyebrow: Pattern · Core
title: Notification patterns
description: Follow the questions to a modal, a banner, a toast or a dialog. Or find a message like yours.
spot: patterns/pattern-notifications-overview
reading-time: auto
:::

::: key-points
- Start with: do they need to do something?
- Only a modal should stop people
- Never let an error vanish
:::

## Follow the questions

<MessageTree />

::: points
- Must act first: modal. Must act, but it can wait: banner
- It’s about something they did: toast
- A problem or warning: a toast that stays until they close it. If it isn’t safe to close, a banner
- Anything else: dialog
:::

## Modal

Stops everything until they answer. Save it for serious things.[^confirm]

::: beside
<MessageExample kind="dialog" title="Delete this permit?" text="You can’t undo this." action="Delete permit" cancel="Keep it" danger />

**Use it when**

- They’re about to delete, pay or send
- They can’t go on without answering
- {x} Not for good news
:::

## Banner

Stays at the top of the page until it’s dealt with.

::: beside
<MessageExample kind="warning" title="3 invoices are overdue" action="Review" />

**Use it when**

- Something needs doing, but not this second
- It’s about the whole page or account
- {x} Not for things they can’t do anything about
:::

## Toast

Shows up, says its bit, and goes away.

::: beside
<MessageExample kind="toast" title="Your changes are saved" />

**Use it when**

- Something they did has worked
- It’s safe to close without acting
- {x} Not for anything they have to fix
:::

## Dialog

Opens when they ask for it, and closes any time.

::: beside
<MessageExample kind="dialog" title="Keyboard shortcuts" text="Press ? at any time to see this list." action="Close" />

**Use it when**

- They want more detail
- They have a small choice to make
- {x} Not for anything that pops up by itself
:::

## Anatomy of a message

All four are built from the same parts. A toast may only need the first two.

::: annotated A message
<MessageAnatomy />

1. Icon: Its shape says what kind of message it is, so color isn’t the only clue
2. What happened: The first few words carry the news
3. What it means: One line, only if they need it
4. What to do: One button, named for what it does
5. Close: Only when it’s safe to miss
:::

## Find one like yours

| The message | Use | Because |
| --- | --- | --- |
| “Your permit was saved” | :badge[success: Toast] | They did it, and it worked |
| “Delete this permit?” | :badge[danger: Modal] | It can’t be undone |
| “Your card has expired” | :badge[warning: Banner] | They need to act, but not right now |
| “What’s a zoning code?” | :badge[accent: Dialog] | They asked to know more |
| “You’ll be signed out in 2 minutes” | :badge[danger: Modal] | They have to answer, or lose their work |
| “3 invoices are overdue” | :badge[warning: Banner] | It stays until they’ve paid |
| “Link copied” | :badge[success: Toast] | Nothing else to do |
| “We couldn’t take your payment” | :badge[warning: Banner] | A toast would vanish before they could fix it |

## Where they go on the page

They’d never all show at once. This is just to see where each one goes.

::: annotated Where each message goes
<MessagePlaces />

1. Banner: Across the top. Pushes the page down, never covers it
2. Modal or dialog: In front of the page. A modal also dims what’s behind
3. Toast: In a corner, out of the way of buttons
:::

## The four, side by side

| What it does | Modal | Banner | Toast | Dialog |
| --- | --- | --- | --- | --- |
| Stops people | Yes | No | No | No |
| Goes away by itself | No | No | Yes, unless it’s a warning | No |
| Moves focus | Yes[^modal] | No | No | Yes[^modal] |
| Good for errors | Rarely | Yes | Only small ones | No |
| Who starts it | Usually them | The system | They do | They do |

## One thing at a time

::: swaps words Do this
- Three toasts in a pile | One toast: “3 permits saved”
- A modal on top of a modal | One modal, with both choices
- A banner on every page for a week | A banner they can close, and it stays closed
- A “Success!” dialog | A toast, or just show the change
:::

## Write it well

::: cards 3 tiles
### Say what happened {message-square-text}
“Permit saved”, not “Success”

### Say what to do {mouse-pointer-click}
“Review invoices”, not “Click here”

### Name the buttons {check}
“Delete permit”, not “Yes”[^confirm]
:::

## Make it work for everyone

::: everyone
- {volume-2} Read it out | `role="status"` for updates. `role="alert"` for problems[^status]
- {focus} Move focus only for modals and dialogs | Into it when it opens, and back to the button when it closes[^modal]
- {keyboard} Close it with Escape | And keep Tab inside while a modal is open[^modal]
- {timer} Give people time | If a message goes away, make it easy to find again[^timing]
:::

## Before you ship

::: checklist Notification checklist
- [ ] It’s the quietest one that does the job
- [ ] It says what happened and what to do
- [ ] It has an icon and words, not just a color[^color]
- [ ] Toasts stay for at least five seconds
- [ ] Escape closes modals and dialogs[^modal]
- [ ] Toasts and banners don’t move focus[^status]
:::

## Sources

::: related aside
- [Toast notification](app:/patterns/toast-notification) {foundations/pattern-code-snippet}: A toast that’s announced, and can be closed.
- [Accessible modal](app:/patterns/accessible-modal) {foundations/pattern-code-snippet}: A modal that keeps focus inside.
- /patterns/feedback
- [Error handling](/patterns/error-handling) {patterns/error-handling}: Saying what went wrong, and the way out.
:::

[^confirm]: Nielsen Norman Group, "Confirmation Dialogs Can Prevent User Errors, If Not Overused".
  https://www.nngroup.com/articles/confirmation-dialog/
  {accessed 2026-12-30}
[^modal]: W3C, "ARIA Authoring Practices: Dialog (Modal) Pattern".
  https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
