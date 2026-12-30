::: hero
eyebrow: Pattern · Core
title: Form patterns
description: Ask for less, one thing at a time, and help people fix mistakes.
spot: patterns/error-handling
reading-time: auto
:::

::: key-points
- Labels above, always in view
- One column, top to bottom
- Check when they press the button, not while they type
:::

## Anatomy of a good form

::: annotated A form for booking an inspection
<InspectionForm />

1. A clear title: Says what they’ll get
2. A label for each field: Above the box, where it stays in view[^place]
3. Help before the box: And a box about as wide as the answer[^text]
4. Choices in view: Radio buttons, when there are only a few
5. A button that says what happens: “Book inspection”, not “Submit”
:::

## Laying it out

::: do
<FormColumns />

Use one column, one question to a row.[^form]
:::
::: dont
<FormColumns double />

Put questions side by side.
:::

Short answers that belong together, like city, state and ZIP code, can share a row.[^form]

## Which kind of field?

| People need to | Use | Not |
| --- | --- | --- |
| Pick one of a few | Radio buttons, all in view | A dropdown |
| Pick one of many | A dropdown, or a search box | A wall of radio buttons |
| Pick several | Checkboxes | A list you hold Ctrl to use |
| Turn something on right now | A switch | A checkbox with a Save button |
| Type a date they know | A text box | A calendar to click through |

## One page or several?

::: cards 2 heads checks
### One page {file-text}
- Up to about seven questions
- They’re all about one thing

### Several short pages {list-ordered}
- Lots of questions, in clear groups
- Some answers change what comes next
- Show “Step 2 of 4”, and save as they go
:::

## When to check

| When | Do this |
| --- | --- |
| While they’re typing | Nothing. Wait until they’ve finished[^valid] |
| When they move to the next field | Usually nothing[^valid] |
| When they press the button | Check everything, then show every problem at once |
| As they fix each one | Clear that error once it’s right |

## When something’s wrong

Say it twice: once at the top, and once next to the field.[^valid]

::: annotated A form with one mistake
<FormErrors />

1. At the top: Even for one mistake. Each line links to its field, and focus moves here[^esum]
2. Next to the field: Says how to fix it. What they typed is still there
:::

## The buttons

::: rows The buttons
- {check} One main button | Says what happens next: “Book inspection”
- {arrow-left} A way out | “Cancel” or “Back”, quieter than the main one
- {loader-circle} While it’s sending | Say “Booking…”, and ignore a second press
:::

## Words for buttons

::: swaps words
- “Submit” | “Book inspection”
- “OK” | “Save changes”
- “Next” | “Next: your contact details”
- “Yes” to “Delete this?” | “Delete booking”
:::

## The code

Autocomplete lets the browser fill in what it knows.[^purpose]

```html
<label for="phone">Phone number</label>
<p id="phone-help">We’ll only call about this visit</p>
<input id="phone" type="tel" autocomplete="tel"
       aria-describedby="phone-help">
```

## Make it work for everyone

::: everyone
- {volume-2} Tie choices to their question | Use `fieldset` and `legend`, so each choice is heard with its question[^relations]
- {hand} Make the label pressable too | Join it to its box, and there’s more to aim for
- {focus} Don’t move people by surprise | Choosing an answer shouldn’t open a new page or jump ahead[^oninput]
- {languages} Say “optional” or “required” in words | Not everyone knows what a star means[^label]
:::

## Before you ship

::: checklist Form checklist
- [ ] Every field has a label you can always see[^place]
- [ ] Errors say what to do, in words[^err]
- [ ] Nothing people typed is lost after an error
- [ ] Name, email and address can fill themselves in[^purpose]
- [ ] It works with only a keyboard
- [ ] Errors and “Saved” are read out[^status]
:::

## Sources

::: related aside
- [Form validation](app:/patterns/form-validation) {foundations/pattern-code-snippet}: An error next to its field, and announced.
- [Login form](app:/patterns/login-form) {foundations/pattern-code-snippet}: Signing in, with errors that help.
- [Error handling](/patterns/error-handling) {patterns/error-handling}: Saying what went wrong, and the way out.
- /voice-and-tone
:::

[^place]: Nielsen Norman Group, "Placeholders in Form Fields Are Harmful".
  https://www.nngroup.com/articles/form-design-placeholders/
  {accessed 2026-12-30}
[^text]: GOV.UK Design System, "Text input".
  https://design-system.service.gov.uk/components/text-input/
  {accessed 2026-12-30}
[^form]: Nielsen Norman Group, "Website Forms Usability: Top 10 Recommendations".
  https://www.nngroup.com/articles/web-form-design/
  {accessed 2026-12-30}
[^valid]: GOV.UK Design System, "Recover from validation errors".
  https://design-system.service.gov.uk/patterns/validation/
  {accessed 2026-12-30}
[^esum]: GOV.UK Design System, "Error summary".
  https://design-system.service.gov.uk/components/error-summary/
  {accessed 2026-12-30}
[^purpose]: W3C, "Understanding SC 1.3.5: Identify Input Purpose".
  https://www.w3.org/WAI/WCAG22/Understanding/identify-input-purpose.html
  {accessed 2026-12-30}
[^err]: W3C, "Understanding SC 3.3.1: Error Identification".
  https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html
  {accessed 2026-12-30}
[^status]: W3C, "Understanding SC 4.1.3: Status Messages".
  https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html
  {accessed 2026-12-30}
[^relations]: W3C, "Understanding SC 1.3.1: Info and Relationships".
  https://www.w3.org/WAI/WCAG22/Understanding/info-and-relationships.html
  {accessed 2026-12-30}
[^oninput]: W3C, "Understanding SC 3.2.2: On Input".
  https://www.w3.org/WAI/WCAG22/Understanding/on-input.html
  {accessed 2026-12-30}
[^label]: W3C, "Understanding SC 3.3.2: Labels or Instructions".
  https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html
  {accessed 2026-12-30}
