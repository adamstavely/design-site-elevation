# Timeline generator: the new layout

Do the [shared parts](README.md#shared-parts) first. The page is `frontend/src/views/TimelineGenerator.vue`.

**New layout** ([open it in a browser](boards/html/timeline-generator.html))

![The new timeline generator](boards/png/timeline-generator.png)

**Today** ([full size](before/timeline-generator.png))

<img src="before/timeline-generator.png" width="420" alt="Today's timeline generator, one long page">

## Where everything goes

Items marked * aren't on the board, but they stay.

| Today | New place |
| --- | --- |
| Page hero | Header: the name only |
| Layout cards | Middle, above the preview: `UiSegmented` with all six |
| Title, summary | Right, **Describe** |
| Key insight (optional) *, Show the title and summary * | Right, **Describe** |
| Accent, theme, date format, space between events, show as cards | Right, **Appearance** |
| Events, with duplicate and remove | Left, **Events** |
| Sort events by date *, and the move up and down buttons * | Left, **Events**, above the list |
| Marker color *, Side of the line * | Left, inside each event |
| Expand all, Collapse all, Add event | Left, below the list |
| Start over, with Undo | Header, as **Load sample data**. Keep the Undo. |
| Preview, with Wide, Tablet and Phone * | Middle. Keep the width switch above the preview. |
| Accessibility list | Bottom bar and review |
| Run the automated check (axe) | Gone. The scan runs when the review opens. |
| Export format, code and download | Review |

## The sections

| Section | At first | Second line when done |
| --- | --- | --- |
| Events | Open | Count and dates: "4 events, Nov 2026 to Feb 2027" |
| Describe | Open while something is missing | "Title and summary added" |
| Appearance | Open | "Auto theme, medium dates, cards on" |

In the list, open one event at a time and keep the others to one line.

## Required, and fix or skip

| Check | Rule |
| --- | --- |
| Title and summary | Required |
| Every event has a title and a date | Fix or skip |
| Markers, icons and line stand out (3:1) | Fix or skip |
| Keyboard, screen reader (axe scan) | Fix or skip |

The existing `accessibilityChecks` list already has the wording for each issue in `detail`.

## Steps

1. Wrap the page in `ToolLayout`, and move each control using the table above. Keep every `v-model` as it is.
2. Change the layout cards to `UiSegmented`, using the same `TIMELINE_STYLES`.
3. Split the existing checks: **Title and summary** is required, and the rest are fix or skip.
4. Move the format picker, the code and the download into the review. The code can be copied from the page today, which would let people skip the review.
5. In the review, show the code with `UiCodeBlock` only once nothing is left to do.
6. Leave saving alone. This tool keeps work in the browser under `cautious-lamp:timeline-generator`, and people's saved timelines should still open.
7. Add `meta: { fullWindow: true }` to the route.
8. Go through [the checklist](README.md#check-each-tool).
