# HCD: change the System Usability Scale icon

NASA-TLX and System Usability Scale both use the `brain` icon, so they look the
same in the side menu and in search.

**Change System Usability Scale from `brain` to `gauge`.** Leave NASA-TLX as it is.

- `gauge` suits a tool that gives one score from 0 to 100.
- `brain` suits NASA-TLX, which measures mental workload.

## Where to change it

Change `icon: 'brain'` to `icon: 'gauge'` on the `/tools/sus` line in each place:

| File | Where |
| --- | --- |
| `frontend/src/components/DocumentationDrawer.vue` | The `tools` list |
| `frontend/src/components/DocumentationDrawer.vue` | The `uxResearchTools` list |
| `frontend/src/router/searchIndex.js` | The `/tools/sus` entry |

`gauge` is already in the app's icon set (`components/ui/icons.js`), so there is
nothing to install or import. The larger illustrations on the HCD page are
already different, so leave those alone.

## Check it

From `frontend/`, run `npm run check:icons`. Then open the HCD side menu and search
for "usability": System Usability Scale shows the gauge, and NASA-TLX still
shows the brain.
