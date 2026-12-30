::: hero
eyebrow: Pattern · Experience
title: Error handling
description: Say what happened, what’s safe and what to do next. In that order, in plain words.
spot: patterns/error-handling
reading-time: auto
:::

::: key-points
- Don’t blame anyone
- Keep everything they typed
- Always give them a way on
:::

## Anatomy of a good error

::: annotated A whole-page error
<ErrorPage />

1. What happened: In words they’d use[^nerr]
2. What’s safe: People worry about this first
3. Two ways on: Now, or later
4. A person: For when neither one works[^prob]
5. A reference: Small, at the bottom. For the help desk[^nerr]
:::

## Three parts, every time

::: message
- danger | We couldn’t send your permit. | What happened | Plain words. No codes[^nerr]
- success | Everything you typed is saved. | What’s safe | Before they start to worry
- info | Try again, or send it later. | What to do | One clear way on, and another
:::

## Where it goes

As close to the problem as you can.[^nerr]

::: cards 2 fit
### One answer
<FieldExample label="Phone number" value="415 555" error="Enter a phone number with 10 digits" />

Next to the field[^valid]

### A whole form
<ErrorList title="There are 2 things to fix" :errors="['Enter a phone number', 'Pick a date']" />

At the top, with links to each one[^valid]

### A whole page
<EmptyRows kind="page" />

In the middle. Keep the menu working

### Something in the background
<MessageExample kind="danger" title="We couldn’t save your last change" action="Try again" />

At the top of the page, until it’s fixed
:::

## Should they try again?

| What happened | Try again? | Instead |
| --- | --- | --- |
| The connection dropped | :check[Yes] | |
| We’re too busy | :check[Yes, in a bit] | Say when |
| The answer isn’t right | :cross[No] | Say how to fix it |
| They’re not allowed | :cross[No] | Say who to ask |
| They were paying | :cross[Check first] | “We’re checking if it went through” |

## The way back

::: rows The way back
1. Keep their work | Every answer stays, whatever happens
2. Take them to the problem | Move to the list of errors at the top[^valid]
3. Let them fix one at a time | Each error goes when it’s right
4. Say it worked | “Thanks. Your permit is on its way”
:::

## Whose fault is it?

Never theirs.[^nerr]

::: do
<MessageExample kind="danger" title="That file is too big" text="Use one under 10 MB." />

Talk about the problem.
:::
::: dont
<MessageExample kind="danger" title="You uploaded an invalid file" />

Talk about the person.
:::

## Say it well

Leave these words out, and say what to do.

::: swaps words
- “Invalid date” | It doesn’t say what’s wrong[^emsg] | “Pick a date after today”
- “Error 500” | The code is for engineers[^nerr] | “Our system is having trouble”
- “You entered the wrong number” | It blames them[^nerr] | “That number doesn’t match a permit”
- “Oops! Our hamsters are asleep” | It stops being funny fast[^nerr] | “We couldn’t load this”
- “Please enter your name” | “Please” makes it sound like a choice[^emsg] | “Enter your name”
- “Unspecified error” | Nobody knows what it means[^emsg] | “We couldn’t send your form”
:::

## When the page doesn’t exist

::: rows Page not found
- {map-pin} There’s one “page not found” page | Use it for every wrong address and broken link, in the app and on this site. Don’t design another.
:::

## The code

```html
<!-- next to a field -->
<input id="phone" aria-invalid="true" aria-describedby="phone-error">
<p id="phone-error">Enter a phone number with 10 digits</p>

<!-- after something they did -->
<p role="alert">We couldn’t save your last change</p>
```

## Make it work for everyone

::: everyone
- {volume-2} Start the page title with “Error:” | Screen readers say it first[^valid]
- {volume-2} Join the error to its field | With `aria-describedby`, people hear both together[^relations]
- {zoom-in} Keep it close when zoomed in | Above or below the field. Off to the side, it can be out of view
- {timer} Leave it there until it’s fixed | Never let an error fade away by itself[^timing]
:::

## Before you ship

::: checklist Error checklist
- [ ] It says what happened and what to do[^nerr]
- [ ] Nothing they typed is lost
- [ ] It’s next to the problem, or at the top of the page
- [ ] It’s read out, and has words as well as red[^status]
- [ ] There’s a way on that isn’t “Try again”
- [ ] The team finds out too, without being told[^prob]
:::

## Sources

::: related aside
- /patterns/forms
- /patterns/feedback
- [Fallback and error states](/ai/fallback-error-states) {ai/fallback-error-states}: What to do when the AI can’t answer.
- /voice-and-tone
:::

[^nerr]: Nielsen Norman Group, "Error-Message Guidelines".
  https://www.nngroup.com/articles/error-message-guidelines/
  {accessed 2026-12-30}
[^prob]: GOV.UK Design System, "There is a problem with the service pages".
  https://design-system.service.gov.uk/patterns/problem-with-the-service-pages/
  {accessed 2026-12-30}
[^valid]: GOV.UK Design System, "Recover from validation errors".
  https://design-system.service.gov.uk/patterns/validation/
  {accessed 2026-12-30}
[^emsg]: GOV.UK Design System, "Error message".
  https://design-system.service.gov.uk/components/error-message/
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^timing]: W3C, "Understanding SC 2.2.1: Timing Adjustable".
  https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html
  {accessed 2026-12-30}
