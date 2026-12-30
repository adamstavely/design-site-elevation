# Data tools

Fixes and updates for five tools. Each folder stands on its own: take them one
at a time, in any order, one pull request each.

| Tool | What gets better | Size of change |
| --- | --- | --- |
| [**Chart builder**](chart-builder/README.md) | Data survives a chart type change, layouts are drawn correctly, exports match the screen | Copy one folder, apply one small patch |
| [**Map maker**](map-maker/README.md) | Import data, four map types, any country's regions, and one US region, division or state | Copy one folder |
| [**Timeline generator**](timeline-generator/README.md) | Six layouts, a preview screen readers can read, and exports that need nothing else installed | Copy one folder |
| [**Table generator**](table-generator/README.md) | The exported React table shows and sorts data the same way as the preview | Copy one folder |
| [**Color scale generator**](color-scale-generator/README.md) | Scales meet the contrast they promise and keep your colors, with a Power BI export | Copy one folder |

See them in [`screenshots/`](screenshots).

A new layout for the first four comes later, once these are in: see [its guide](../data-viz/generator-layout/README.md).

**Also in this folder,** each with its own guide. The steps below don't apply to them:

- [Tool references](references/README.md): new layouts for JAWS commands, Penpot for beginners and Units of measure.
- [Toolcraft](toolcraft/README.md): 27 creative tools for the Tools page.
- [Gradient generator](gradient-generator/README.md): the same new layout, as design boards and a guide.
- [Photosensitivity analysis](photosensitivity/README.md): catches flashing the tool misses today, and shows when it happens. One patch.

## Which route?

The default chart colors have a newer fix, which isn't in `main` or in these folders: [apply it too](../data-viz/README.md#fix-the-default-chart-colors).

Everything else here is already in `cautious-lamp` `main`, at commit `758416f`. So there are two ways to get it:

| Your copy | Do this |
| --- | --- |
| **You can update to `main`** (best) | Merge or rebase onto `main`. You get all five tools and the [data viz section](../data-viz/README.md), and there is nothing to do in this folder. |
| **You can't update to `main` yet** | Use the folders here, one tool at a time. |

The [style guide patch](../docs/STYLE_GUIDE.md) needs `main` at `758416f`, so an
older copy has to be updated before that step whichever route you take.

**Don't copy these folders after the style guide is in.** They hold the pages
as they were before it, so copying them would undo its styling and break the build.

## How old can your copy be?

| Tool | Your copy needs | Oldest version tested |
| --- | --- | --- |
| Map maker, timeline generator, color scale generator | `frontend/src/router/searchIndex.js` | `8ec18e5` |
| Chart builder, table generator | `frontend/src/components/ui/UiAnnounce.vue` | `ba54629` |

If the file in the middle column is missing, these pages use shared components
your copy doesn't have. Update from `main` instead of adding them by hand.

On a copy between those versions and `main`, some of a tool's changes may already
be there. Copying the folder is still safe, and `git diff` shows what is new.

## Working through it

- [ ] Choose a route above
- [ ] Table generator (smallest, a good first one)
- [ ] Color scale generator
- [ ] Timeline generator
- [ ] Map maker
- [ ] Chart builder (the only one with a patch)

## Verified

Each tool was added on its own to a clean copy of the oldest version in the
table. The full test suite, the style, component and icon checks and the build
passed each time. The same is true with all five added together to `ba54629`, where each tool
was also opened in a browser and its main changes tried.

## Related fixes not in here

The same work also corrected the contrast checker, APCA calculator, spacing
scale and other small tools. Those are in `main` only.
