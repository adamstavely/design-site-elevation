# Chart builder: the new layout

Do the [shared parts](README.md#shared-parts) first. The page is `frontend/src/views/ChartBuilder.vue`.

**New layout** ([open it in a browser](boards/html/chart-builder.html))

![The new chart builder](boards/png/chart-builder.png)

**Everything done** ([open it in a browser](boards/html/chart-builder-done.html))

![The chart builder with every section done](boards/png/chart-builder-done.png)

**Today** ([full size](before/chart-builder.png))

<img src="before/chart-builder.png" width="360" alt="Today's chart builder, one long page">

## Apply the color fix first

Apply [the chart colors fix](../README.md#fix-the-default-chart-colors) before this layout goes live.
Without it, new charts start with a contrast issue their author didn't cause, and they'd have to
fix or skip it every time.

## Where everything goes

Items marked * aren't on the board, but they stay.

| Today | New place |
| --- | --- |
| Page hero | Header: the name only |
| 22 chart type cards | Middle, above the preview: five in `UiSegmented`, and the rest under **17 more** |
| Chart title, summary, key insight | Right, **Describe** |
| Use suggested * (key insight) | Right, **Describe**, under Key insight |
| Datasets | Left, **Data**, as one table: a row for each point, a column for each series |
| Dataset names * | Left, **Data**: the column headings, editable |
| Fields for other chart types * | Left, **Data**, as they are today |
| The notice about data changing shape * | Left, **Data**, at the top |
| Color scheme, secondary encoding | Right, **Color** |
| Custom colors * | Right, **Color**, when the scheme is Custom |
| Show legend, X and Y axis labels | Right, **Axes and legend** |
| Data unit * | Right, **Axes and legend** |
| Reduce motion *, Pause animation * | Right, a fourth section: **Motion** |
| Preview, and the arrow key hint * | Middle |
| Data table, with Show table * | Middle, under the preview |
| Load sample data | Header |
| Accessibility score and its list | Bottom bar and review |
| Run accessibility check | Gone. The scan runs when the review opens. |
| Seven export buttons | Review, as the file type |

## The sections

| Section | At first | Second line when done |
| --- | --- | --- |
| Data | Open | "3 series, 4 points" |
| Describe | Open while something is missing | "Title, summary and key insight added" |
| Color | Open while something is wrong | "Default colors, with shapes" |
| Axes and legend | Closed | "Quarter, Visits (thousands), legend on" |
| Motion | Closed | "Motion on" or "Motion reduced" |

Hide the axis labels for pie, doughnut, polar and gauge charts, as today. The section is then just **Legend**.

## The chart type picker

- Show line, area, bar, stacked bar and combo. The other 17 go in the menu, with their icons and descriptions.
- When someone picks from the menu, the menu button shows that chart's name and looks selected.

## Required, and fix or skip

| Check | Rule | One-step fix |
| --- | --- | --- |
| Title, summary, key insight | Required | |
| Chart has data | Required | |
| Color is the only cue (`colorOnlyEncoding`) | Fix or skip | **Add shapes**: set the secondary encoding to the first one this chart type offers. Name the button after it. |
| Contrast (`contrastIssues`) | Fix or skip | |
| Keyboard, screen reader (axe scan) | Fix or skip | |
| Zoom (`zoomIssues`) | Advice only | |
| Motion | Advice only | |

## Steps

1. Apply the color fix.
2. Wrap the page in `ToolLayout`, and move each control using the table above. Keep every `v-model` as it is.
3. Build the chart type picker.
4. Turn the datasets into one table. Points are already shared between series, so keep using `addMultiDataItem`, `setMultiRowLabel` and the rest. If it gets wider than the panel, let the table scroll sideways.
5. Leave the fields for the other chart types as they are. Only the multi-series data changes.
6. Put the seven formats from `exportActions` in the review's file type menu.
7. In `exportChart`, remove the warnings and the "Export anyway" question. The review does that job now. Remove `canExport` too: it always says yes.
8. Add `meta: { fullWindow: true }` to the route.
9. Go through [the checklist](README.md#check-each-tool) with a line, a pie, a gauge and a sankey chart. Between them they cover the different kinds of data.
