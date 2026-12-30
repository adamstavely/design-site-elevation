::: hero
eyebrow: Pattern · Experience
title: Empty and loading states
description: A blank space makes people wonder if it’s broken. Say why it’s empty, and what to do next.
spot: patterns/empty-loading-states
reading-time: auto
:::

::: key-points
- Work out why it’s empty first
- Offer one thing to do
- Show the shape of what’s coming
:::

## Four kinds of empty

They look alike. Each needs its own words and its own way out.[^empty]

::: cards 2 fit
### Nothing yet
<EmptyKind kind="yet" />

Say what goes here, and how to start

### Nothing found
<EmptyKind kind="found" />

Repeat what they looked for. Offer to clear it

### All done
<EmptyKind kind="done" />

This one’s good news. No button needed

### Not allowed
<EmptyKind kind="locked" />

Say who can help, if it’s all right to say it exists
:::

## Why is it empty?

Ask this first. The answer tells you what to write.

| Because | Say | Offer |
| --- | --- | --- |
| They haven’t started | What will go here[^empty] | The first step |
| Their search found nothing | What they searched for | Clear the search |
| Their filters hide it | How many filters are on | Clear the filters |
| They’ve finished | That they’re done | Nothing, or what’s next |
| They’re not allowed | That it’s closed to them | Who to ask |
| It broke | That it’s our problem | Try again |

## Anatomy of a good empty state

::: annotated A screen with nothing in it yet
<EmptyAnatomy />

1. What’s true right now: Short and plain. Never just “No data”
2. What will go here: So people learn what this part is for[^empty]
3. One thing to do: The step that fills it. Leave it out if there isn’t one
:::

## Say it well

::: swaps words
- “No data” | “No inspections booked”
- “0 results” | “Nothing matches ‘harbr’”
- “Oops, it’s lonely in here!” | “No messages yet”
- “Access denied” | “You can’t see these permits yet”
:::

## Help them start

Pick one. More than that is a menu.

::: cards 2 heads checks
### One button {mouse-pointer-click}
- The first step is quick
- There’s only one way to start

### A ready-made start {copy}
- A blank page is daunting
- “Start from last year’s permit”

### An example {eye}
- It’s hard to picture
- Mark it “Example”, so nobody thinks it’s real

### A link to help {book-open}
- There’s something to learn first
- Send them to one page, not the help home page
:::

## One list, five moments

The title, the search and the columns stay put. Only the middle changes.

::: story One list, five moments
### The first visit
<ListMoment at="first" panel />

Say what the list is for, and how to add the first one.[^empty]

### It’s loading
<ListMoment at="loading" panel />

Gray shapes, in the shape of the rows.[^skeleton]

### Here it is
<ListMoment at="full" panel />

The rows land where the shapes were. Nothing jumps.

### A search finds nothing
<ListMoment at="search" panel />

Repeat what they typed. Clearing it is one press.

### It won’t load
<ListMoment at="problem" panel />

An error isn’t the same as empty. Say so.
:::

## While it loads

Under 10 seconds, show gray shapes for a whole page.[^skeleton] Match what’s coming.

::: do
<ListMoment at="loading" />

Use the shape of the real rows.
:::
::: dont
<ListMoment at="cards" />

Use a shape that turns into something else.
:::

## Don’t flash

A loading sign that blinks on and off feels slower than none.

::: flow When to show that it’s loading
1. Right away | Show nothing extra. It may be about to arrive
2. After a second | Show gray shapes or a spinner[^times]
3. *After ten* | Say how far along it is[^times]
4. When it’s here | Swap it all at once, not piece by piece
:::

## Make it work for everyone

::: everyone
- {volume-2} Say each change once | The words for every moment are below[^status]
- {eye} Hide the gray shapes from screen readers | “Loading permits” is all they need to hear
- {focus} Keep people where they are | When the rows arrive, focus doesn’t move
- {circle-pause} Hold the gray shapes still | For people who ask for less motion[^motion]
:::

What a screen reader should say at each moment.[^status]

| When | It says |
| --- | --- |
| It’s loading | “Loading permits” |
| It’s here | “12 permits” |
| Nothing was found | “No permits match harbr” |
| It broke | “We couldn’t load your permits” |

## Before you ship

::: checklist Empty and loading checklist
- [ ] Every list, table and search has an empty state
- [ ] “Nothing yet” and “nothing found” say different things
- [ ] Loading, “12 permits” and “none found” are read out[^status]
- [ ] The page doesn’t jump when things arrive
- [ ] Gray shapes hold still for people who ask for less motion[^motion]
- [ ] You’ve tried it on a slow connection
:::

## Sources

::: related aside
- /patterns/feedback
- /patterns/data-display
- /patterns/error-handling
- /patterns/ai-thinking-states
:::

[^empty]: Nielsen Norman Group, "Designing Empty States in Complex Applications: 3 Guidelines".
  https://www.nngroup.com/articles/empty-state-interface-design/
  {accessed 2026-12-30}
[^skeleton]: Nielsen Norman Group, "Skeleton Screens 101".
  https://www.nngroup.com/articles/skeleton-screens/
  {accessed 2026-12-30}
[^times]: Nielsen Norman Group, "Response Times: The 3 Important Limits".
  https://www.nngroup.com/articles/response-times-3-important-limits/
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^motion]: W3C, "Understanding SC 2.3.3: Animation from Interactions".
  https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
  {accessed 2026-12-30}
