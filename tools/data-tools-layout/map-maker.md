# Map maker: the new layout

Do the [shared parts](README.md#shared-parts) first. The page is `frontend/src/views/MapMaker.vue`.

**New layout** ([open it in a browser](boards/html/map-maker.html))

![The new map maker](boards/png/map-maker.png)

**Today** ([full size](before/map-maker.png))

<img src="before/map-maker.png" width="420" alt="Today's map maker">

## New: a title and a summary

The map maker has neither today, so its maps leave without any words. Add both, as required fields.

| Field | Where it's used |
| --- | --- |
| Title | The map's accessible name, the data table's caption, and `<title>` in the SVG |
| Summary | The map's description on the page, and `<desc>` in the SVG |

- `mapName` ("Choropleth map of US states") names the map today. Offer it as the title's placeholder, not as its value, so people write their own.
- Keep the list of values in `mapLabel` as part of the map's description.
- A PNG can't hold a description. When someone exports one, offer the title and summary as text to copy.

## Where everything goes

Items marked * aren't on the board, but they stay.

| Today | New place |
| --- | --- |
| Page hero | Header: the name only |
| Map type cards | Middle, above the preview: `UiSegmented` with all four |
| Data: file drop, paste box, rows | Left, **Data**. One view instead of two tabs. **Paste** opens the text box. |
| Table picker for flow maps * (Places, Flows) | Left, **Data**, at the top |
| Download CSV * | Left, **Data**, at the bottom |
| Match report * | Left, **Data**, above the rows. Keep its suggested fixes. |
| Load sample data | Header |
| Geographic area, country regions or focus | Right, **Area** |
| Projection *, Fit remote regions *, Show regions without data * | Right, **Area**, when they apply |
| Scheme, colors, number of classes | Right, **Color** |
| Midpoint *, Classes method *, Class breaks * | Right, **Color**, when they apply |
| Preview, with Map and Table * | Middle. Keep the switch above the map. |
| Back button *, path (country, region) *, "Select a state…" hint * | Middle, above the map |
| PNG and SVG buttons | Review, as the file type |

## The sections

| Section | At first | Second line when done |
| --- | --- | --- |
| Data | Open | "51 rows, all on the map" |
| Describe | Open while something is missing | "Title and summary added" |
| Area | Closed | "US states, all of the United States" |
| Color | Closed | "Blue, sequential, 5 classes" |

The page says "Colour" today. Use "Color", like the rest of the site. **Color** is only for choropleth maps, as it is today. Hide the section for the other three types.

Show about six rows at first, with "Showing 6 of 51 rows" and a way to show the rest.

## Required, and fix or skip

| Check | Rule |
| --- | --- |
| Title, summary | Required |
| At least one row on the map | Required |
| Rows that aren't on the map | Fix or skip: "3 rows aren't on the map" |

The existing `report` already lists the rows that aren't on the map and why. This tool has no
accessibility scan today, so don't show one as passing.

## Steps

1. Add the title and summary, and use them in the four places above.
2. Wrap the page in `ToolLayout`, and move each control using the table above. Keep every `v-model` as it is.
3. Change the map type cards to `UiSegmented`, using the same `mapTypes`.
4. Join **Import** and **Edit rows** into one view.
5. The map measures its own box, which has a fixed height today. Let it fill the middle, and check it redraws when the window changes size.
6. Turn the match report into the "rows aren't on the map" issue.
7. Move the PNG and SVG exports into the review.
8. Add `meta: { fullWindow: true }` to the route.
9. Go through [the checklist](README.md#check-each-tool), once for each map type.
