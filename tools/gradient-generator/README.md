# Gradient generator: the new layout

This is a guide with design boards, not finished code. It uses the same full-window layout as the
[data tools](../../data-viz/generator-layout/README.md).

Do that layout's [shared parts](../../data-viz/generator-layout/README.md#shared-parts) first. The page is `frontend/src/views/GradientGenerator.vue`.

**New layout** ([open it in a browser](boards/html/gradient-generator.html))

![The new gradient generator](boards/png/gradient-generator.png)

**Today** ([full size](before/gradient-generator.png))

<img src="before/gradient-generator.png" width="420" alt="Today's gradient generator, one long page">

## What's different from the data tools

- There's nothing to describe, so nothing is typed in before export.
- The header has no **Load sample data**. The tool opens with a gradient already in it.
- It doesn't need the axe scan. Text contrast is its one accessibility check.
- The review also holds the code, because most people come here to copy it.

## Where everything goes

Items marked * aren't on the board, but they stay.

| Today | New place |
| --- | --- |
| Page hero | Header: the name only |
| Gradient type | Middle, above the preview: `UiSegmented` with all three |
| Preview, and the white, dark and gray tiles | Middle |
| Color stops: color, position, opacity, move | Left, **Color stops** |
| Drag to reorder *, remove a stop * (with three or more) | Left, on each stop |
| Load from Palette Builder | Left, **Use a saved palette**. The palette menu * and its messages * open below the button. |
| Layers, Add layer | Left, **Layers** |
| Move and delete a layer *, the note about layer order * | Left, **Layers** |
| Blend mode | Left, **Layers**, for the selected layer |
| Angle and direction presets (linear) | Right, **Direction**. The eight presets become one `UiSelect`. |
| Position, shape and size (radial) * | Right, in the same place, titled **Shape and position** |
| Position and angle (conic) * | Right, in the same place, titled **Position and angle** |
| Accessibility check: text color, backdrop, ratio, sample | Right, **Text on top**. Backdrop is now **Behind the gradient**. |
| Animation switch | Right, **Animation** |
| Animation type *, duration *, direction * and messages * | Right, **Animation**, when it's on |
| Export dialog | Review |

## The sections

| Section | At first | Second line when done |
| --- | --- | --- |
| Color stops | Open | "2 stops, blue to purple", or just "2 stops" if naming colors is extra work |
| Layers | Closed | "1 layer, normal blend" |
| Direction | Open | "To right, 90°" |
| Text on top | Open | "Black text passes, 4.96:1" |
| Animation | Closed | "Off", or the type and duration: "Angle, 3s" |

- Open one stop at a time, and keep the others to one line.
- With two or more layers, say which one is being edited: "Layer 2, 3 stops".
- When the angle isn't one of the eight presets, the Direction menu shows **Custom**.

## Required, and fix or skip

| Check | Rule | One-step fix |
| --- | --- | --- |
| At least one layer is showing | Required | |
| Text contrast is 4.5:1 or more (`contrastRatio`) | Fix or skip | **Use black text** or **Use white text**, whichever passes. If neither does, leave the button out. |
| Text color can't be read (`contrastRatio` is `null`) | Fix or skip | |

Skipping is fine when no text goes on the gradient, and the review says so.

**With two or more layers showing, the ratio is an estimate.** It doesn't count blend modes or each
layer's direction. Say "Text contrast is about 4.96:1" and don't show it as passing. Show it as advice, so
it doesn't hold up export.

## The review

| 1 thing left | Ready |
| --- | --- |
| [<img src="boards/png/gradient-review-to-do.png" width="440" alt="The review with one issue: white text is hard to read, with buttons to use black text or skip">](boards/png/gradient-review-to-do.png) | [<img src="boards/png/gradient-review-ready.png" width="440" alt="The review when it's ready, with the CSS and a Copy button">](boards/png/gradient-review-ready.png) |

- **Code format:** the seven formats in `exportFormatOptions`. Show the code only once nothing is left to do.
- **File type:** the four in `fileExports`: PNG, SVG, Adobe and Penpot.
- The code on the board is an example. Keep what `formattedExportCode` makes today.
- Keep the export messages here, such as the one about conic gradients in SVG.

## Steps

1. Wrap the page in `ToolLayout`, and move each control using the table above. Keep every `v-model` as it is.
2. Leave the script's names alone (`colorStops`, `layers`, `exportFormat` and the rest). The tests use some of them.
3. Change the direction presets to a `UiSelect` on `linearAngle`, using the same `linearDirections`, plus **Custom**.
4. Make each stop open and close. Leave `moveColorStop` and the drag handlers as they are.
5. Turn `contrastRatio` into the check above.
6. Move the code and the file exports from the `UiDialog` into the review, then remove that dialog.
7. Add `meta: { fullWindow: true }` to the `/tools/gradient-generator` route.
8. Go through [the checklist](../../data-viz/generator-layout/README.md#check-each-tool) with a linear, a radial and a conic gradient, then with two layers and with animation on.

This tool's tests:

```bash
(cd frontend && npx vitest run tests/gradientGeneratorFunctional.test.js)
```
