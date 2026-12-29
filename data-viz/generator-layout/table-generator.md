# Table generator: the new layout

Do the [shared parts](README.md#shared-parts) first. The page is `frontend/src/views/TableGenerator.vue`.

**Today**

![Today's table generator](before/table-generator.png)

**New layout** ([open it in a browser](boards/html/table-generator.html))

![The new table generator](boards/png/table-generator.png)

## Where everything goes

| Today | New place |
| --- | --- |
| Page hero | Header: the name only |
| Configuration: title, summary, key insight | Right, **Describe** |
| Enable sorting, filtering, pagination, rows per page, selection mode | Right, **Features** |
| Striped rows, hover effects | Right, **Appearance** |
| Columns | Left, **Columns** |
| Rows | Left, **Rows** |
| Preview, with its filters and page buttons | Middle |
| Accessibility score and its list | Bottom bar and review |
| Run accessibility check | Gone. The scan runs when the review opens. |
| Export format and generated code | Review |

## The sections

| Section | At first | Second line when done |
| --- | --- | --- |
| Columns | Open | The column names: "Name, Age, Email" |
| Rows | Closed | "5 rows" |
| Describe | Open while something is missing | "Title, summary and key insight added" |
| Features | Closed | What's on: "Sorting, filtering, pagination" |
| Appearance | Closed | What's on: "Striped rows, hover effects" |

Each column is a row that opens to show its name, type, **Sortable** and **Filterable**. Only the first is open at first.

## Required, and fix or skip

| Check | Rule |
| --- | --- |
| Title, summary, key insight | Required |
| Keyboard, screen reader (axe scan) | Fix or skip |

## Steps

1. Wrap the page in `ToolLayout`, and move each control using the table above. Keep every `v-model` as it is.
2. Remove the red error text that shows before anyone has typed. The section's warning says it now.
3. Move the format picker and the code into the review. The code can be copied from the page today, which would let people skip the review.
4. In the review, show the code with `UiCodeBlock` only once nothing is left to do.
5. Add a file download for **Export**. Today this tool can only copy. The timeline generator's `download` function shows how.
6. Add **Load sample data**. This tool has none today. Put back the columns and rows it starts with, and offer **Undo**, as the timeline generator's `startOver` does.
7. Add `meta: { fullWindow: true }` to the route.
8. Go through [the checklist](README.md#check-each-tool).
