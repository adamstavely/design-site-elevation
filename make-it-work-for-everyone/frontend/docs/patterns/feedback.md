::: hero
eyebrow: Pattern · Core
title: Feedback patterns
description: When people do something, tell them what happened. Pick the quietest way that works.
spot: patterns/empty-loading-states
reading-time: auto
:::

::: key-points
- Answer every action, right away
- Pick the quietest kind that works
- Say what to do next
:::

## Five kinds of feedback

::: cards 2 fit wide
### Toast
<MessageExample kind="toast" title="Changes saved" />

A small message that goes away by itself. For good news

### Alert
<MessageExample kind="warning" title="Your permit ends in 5 days" />

Stays on the page. For things to know or act on

### Loading
<WaitPicture kind="shapes" />

Shows something is on its way

### Problem
<EmptyRows kind="unsaved" />

What’s wrong, what’s safe, what to do

### Done
<BookedPanel />

For the end of something big. Say what happens next
:::

## Which one?

| What happened | Use |
| --- | --- |
| Something small worked | A toast, or change the thing itself |
| Something big is finished | A “Done” page or panel |
| It’s going to take a moment | Loading |
| People should know something | An alert |
| It didn’t work | An error, right where they are |

## Four kinds of alert

A word and an icon, never just a color.[^color]

<AlertKinds />

## Toasts that work

::: rows Toasts that work
- {type} Keep it short | “Changes saved”. A few words
- {timer} At least five seconds | Longer if there’s more to read
- {undo-2} Offer “Undo” when you can | Better than asking “Are you sure?” for small things
- {circle-x} Not for problems they have to fix | It could vanish before they act
:::

## Second by second

These limits come from how people think, not how fast computers are.[^times]

::: story What to show as time passes
### 0.1s | It feels instant
<WaitMoment at="instant" />

The button changes the moment it’s pressed.[^times]

### 1s | They notice the wait
<WaitMoment at="second" />

Show it’s working. Keep the page as it was.[^times]

### 10s | They start to drift off
<WaitMoment at="ten" />

Say how far along it is.[^times] Let them stop it.

### 1m+ | They want to do something else
<WaitMoment at="minute" />

Let them leave. Tell them when it’s done.
:::

## Spinner, shapes or bar?

::: cards 3 fit
### Spinner
<WaitPicture kind="spinner" text="Loading fees…" />

One part of the page[^skel]

### Gray shapes
<WaitPicture kind="shapes" />

A whole page, in the shape of what’s coming[^skel]

### Progress bar
<WaitPicture kind="bar" text="Uploading" />

Over 10 seconds[^skel]
:::

## Then say how it went

::: cards 2 fit
### It worked
<MessageExample kind="toast" title="Permit saved" action="Undo" />

A few words. It goes away by itself after five seconds or more

### It didn’t
<MessageExample kind="danger" title="We couldn’t save that" text="Your changes are still here." action="Try again" />

Stays until they deal with it, next to what they were doing
:::

## Anatomy of an error

::: annotated An error
<ErrorAnatomy />

1. What happened: In plain words, with no codes
2. What’s safe: People worry about this first
3. What to do: One clear way on, and another if that fails
:::

## Make it work for everyone

::: everyone
- {volume-2} Read out good news quietly | `role="status"` waits for a gap[^status]
- {bell} Interrupt only for problems | `role="alert"` is read out right away[^status]
- {circle-pause} Hold still when asked | For people who want less motion, swap the spinner for “Loading”[^anim]
- {timer} Give people time to read | Keep messages somewhere, or let people make them stay[^timing]
:::

Screen readers need to hear it, without being moved away from what they’re doing.[^status]

```html
<p role="status">Permit saved</p>
<p role="alert">We couldn’t save your permit</p>
```

## Before you ship

::: checklist Feedback checklist
- [ ] Something changes right after every press[^times]
- [ ] Every message has words, not just a color[^color]
- [ ] Messages are read out, without moving focus[^status]
- [ ] Errors stay until people deal with them
- [ ] Anything in a toast can be found again later[^timing]
- [ ] You’ve tried it on a slow connection
:::

## Sources

::: related aside
- /patterns/notifications
- [Toast notification](app:/patterns/toast-notification) {foundations/pattern-code-snippet}: A toast that’s announced, and can be closed.
- [Empty and loading states](/patterns/empty-loading-states) {patterns/empty-loading-states}: What to show before the content arrives.
- [Error handling](/patterns/error-handling) {patterns/error-handling}: Saying what went wrong, and the way out.
:::

[^color]: W3C, "Understanding SC 1.4.1: Use of Color".
  https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html
  {accessed 2026-12-30}
[^times]: Nielsen Norman Group, "Response Times: The 3 Important Limits".
  https://www.nngroup.com/articles/response-times-3-important-limits/
  {accessed 2026-12-30}
[^skel]: Nielsen Norman Group, "Skeleton Screens 101".
  https://www.nngroup.com/articles/skeleton-screens/
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
[^anim]: W3C, "Understanding SC 2.3.3: Animation from Interactions".
  https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
  {accessed 2026-12-30}
