::: hero
eyebrow: Data visualization
title: Dashboard patterns
description: 44 patterns in eight groups. Use them to compare designs, or as a checklist while you explore.
spot: foundations/dashboard-patterns
reading-time: 4
:::

::: key-points
- **Component patterns** are what goes on the dashboard: data, context, charts and interactions
- **Composition patterns** are how it fits together: space, pages, layout and color
- Combine them. No pattern rules out another group's
:::

::: choose What are you deciding?
- How much data to show -> [Data information](#data-information)
- How to explain the data and earn trust -> [Meta information](#meta-information)
- Which chart, number or table to use -> [Visual representations](#visual-representations)
- What people can do -> [Interactions](#interactions)
- What to do when it doesn't fit -> [Screenspace](#screenspace)
- How to split it into pages -> [Structure](#structure)
- Where things go on the page -> [Page layout](#page-layout)
- How to use color -> [Color](#color)
:::

## The cheatsheet

All eight groups on one page, numbered in the order of the [design process](./dashboard-design). Select it to see it larger.

![Dashboard design cheatsheet: eight numbered cards showing the patterns for data, structure, visual representation, page layout, screenspace, interaction, meta information and color.](/svgs/data-viz/figures/cheatsheet-compact.svg "The compact cheatsheet")

## Component patterns

What goes on the dashboard: the data and how it is presented.

### Data information

How much of the data to show, from the most detail to the least.

| | Pattern | What it is |
| --- | --- | --- |
| <img src="/svgs/data-viz/patterns/data-detailed.svg" alt="" width="44" height="44"> | **Detailed dataset** | Raw data, for overview, comparison and exploration |
| <img src="/svgs/data-viz/patterns/data-aggregated.svg" alt="" width="44" height="44"> | **Aggregated** | Many data points combined into one, such as a sum or mean |
| <img src="/svgs/data-viz/patterns/data-filtered.svg" alt="" width="44" height="44"> | **Filtered** | A subset, such as the last 14 days |
| <img src="/svgs/data-viz/patterns/data-threshold.svg" alt="" width="44" height="44"> | **Thresholds** | A judgment: good, bad or neutral |
| <img src="/svgs/data-viz/patterns/data-derived.svg" alt="" width="44" height="44"> | **Derived values** | Something calculated from the data, such as a trend or KPI |
| <img src="/svgs/data-viz/patterns/data-individual.svg" alt="" width="44" height="44"> | **Individual values** | One data point that matters, such as the latest |

::: details Data information in detail

**Detailed datasets** offer a more complete presentation of data. This can include multiple data elements and attributes, time series, and detailed geographic information which all show raw data. In the case of time series, a dataset is often filtered to a time range of relevance, e.g., the *last 14 days*. Showing raw data implies lots of details but little "judgement" about which characteristics of this data set are important. Datasets are shown to provide an overview, support comparison of multiple data sets, and to encourage individual exploration and analysis.

**Aggregated data** are the result of bringing together numerous data points into a new and more concise data point. For example, data values from the individual regions of a country may be aggregated into a sum or mean value about the country as a whole. Aggregation often implies the presence of multiple related data values, which may be of particular interest to a dashboard user.

**Filtered** shows a subset of the original (detailed) data, e.g., the last 14 days or any other simple rule to show a subset of the data available.

**Thresholds** make an explicit judgment about a data point, e.g., indicating whether a situation is *good*, *bad*, or *neutral*, according to objective thresholds for subjective labels. Thresholds are one of the highest levels of abstraction found in dashboards, as thresholds can have specific semantic meaning and implications.

**Derived values** include information derived from datasets or other values (e.g., trends). These provide a degree of abstraction over a data set, since they imply a specific interest in these derived values rather than the raw data. For example, derived values can be Key Performance Indicators in a given context. In many cases, derived values have been calculated independently from the dashboard (e.g., incidence values per fixed population).

**Individual values** are specific data points in a data set, e.g., the most recent value in a time series. Showing an individual value (compared to the entire or a filtered data set) implies the importance of the single, e.g., most recent, or highest, value in a given context.

:::

### Meta information

The context people need to understand and trust the data.

| | Pattern | What it is |
| --- | --- | --- |
| <img src="/svgs/data-viz/patterns/meta-source.svg" alt="" width="44" height="44"> | **Data source** | Where the data comes from |
| <img src="/svgs/data-viz/patterns/meta-disclaimer.svg" alt="" width="44" height="44"> | **Disclaimer** | Assumptions, limits and missing data |
| <img src="/svgs/data-viz/patterns/meta-description.svg" alt="" width="44" height="44"> | **Data description** | What the dashboard is showing |
| <img src="/svgs/data-viz/patterns/meta-update.svg" alt="" width="44" height="44"> | **Update information** | When the data was last updated |
| <img src="/svgs/data-viz/patterns/meta-annotation.svg" alt="" width="44" height="44"> | **Annotations** | Marks that highlight a point, change or development |

::: details Meta information in detail

**Data source:** identifies where data comes from, potentially including links and explanations about how data were collected and analyzed, and which tools were used. May also provide direct access to the data (e.g., in embedded tables).

**Disclaimer:** indicates specific assumptions and decisions in data processing and visualization, or gives context for data and how it is presented. For example, dashboards may outline limitations in the data and explain why data may be missing/misleading.

**Data description:** gives a high-level description of the data to explain what the dashboard is showing.

**Update information:** indicates when the data was last updated, typically specifying a date and/or time.

**Annotations:** extra graphical embellishments added by the dashboard author to highlight specific points, changes, or developments in the data.

:::

### Visual representations

How to draw the data, from the most detail to the least.

| | Pattern | What it is |
| --- | --- | --- |
| <img src="/svgs/data-viz/patterns/vis-tables.svg" alt="" width="44" height="44"> | **Tables** | Raw values in rows and columns |
| <img src="/svgs/data-viz/patterns/vis-lists.svg" alt="" width="44" height="44"> | **Text lists** | Text or categories, where precise values matter less |
| <img src="/svgs/data-viz/patterns/vis-maps.svg" alt="" width="44" height="44"> | **Maps** | Data tied to places |
| <img src="/svgs/data-viz/patterns/vis-detailed.svg" alt="" width="44" height="44"> | **Detailed charts** | Charts with axes and ticks, for reading precise values |
| <img src="/svgs/data-viz/patterns/vis-signature.svg" alt="" width="44" height="44"> | **Signature charts** | Tiny charts without labels, for a quick sense of a trend |
| <img src="/svgs/data-viz/patterns/vis-gauges.svg" alt="" width="44" height="44"> | **Gauges and progress bars** | A value on a scale or range |
| <img src="/svgs/data-viz/patterns/vis-trend-arrows.svg" alt="" width="44" height="44"> | **Trend arrows** | The direction of change |
| <img src="/svgs/data-viz/patterns/vis-pictograms.svg" alt="" width="44" height="44"> | **Pictograms** | Symbols that stand for data, or for its type |
| <img src="/svgs/data-viz/patterns/vis-numbers.svg" alt="" width="44" height="44"> | **Numbers** | One key value, shown large |

::: details Visual representations in detail

**Tables:** these show raw data values in a tabular format. The most simple form of a table is a simple key-value list, but tables can show several columns and may include *signature charts* and/or *trend-arrows*. Tables do not need to contain numerical values, but can also include information through color/darkness (e.g., heatmaps).

**Text Lists:** lists of textual information, such as tickers, that show non-quantitative information. Lists also suit categorical data, where the categories matter more than precise values.

**Maps:** geographic visualizations that show data in relation to geographic locations. Maps can range from simple point maps to complex choropleth maps with detailed geographic boundaries.

**Detailed Charts:** detailed visualizations with sufficient details to read and understand precise values (e.g., axes, ticks, values, etc).

**Signature Charts:** small and concise visualizations without axis descriptions, labels, or tickmarks. The idea is to give a quick understanding of a trend, akin to sparklines, rather than allowing the reading of precise values.

**Gauges and progress bar:** any sort of visualization used to represent a scale or range of a value. Specific solutions include semi-circular gauges, linear progress bars, thermometers, etc. Values represented by range-representations can refer to both values that only grow (e.g., vaccination of population), as well as fluctuating values (e.g., cases per 1000 people). Some gauges come with an indication of 'critical' ranges, i.e., a *threshold* indicating if values are positive/negative.

**Trend-arrows:** small arrows pointing up or down, used to indicate the direction of change in a data value. Some trend arrows are binary (up/down/neutral), whilst others include more fine-grained slopes. Trend arrows are often red or green, depending on semantics (positive/negative). These are often shown alongside *numbers* or included in *tables*.

**Pictograms:** abstract representations or symbols that illustrate concepts in the data. Can be used to represent data (i.e., conveying specific data information), or to designate the type of a data value found near the pictogram (but not conveying specific data information).

**Numbers:** individual numbers placed prominently on a dashboard, mostly used to indicate single key values. Numbers can represent absolute values, proportions (e.g., percentage or normalized *per million*) and have specific units. Numbers are usually large in text size, compared to, e.g., titles and descriptions, to draw attention to their value. They are sometimes colored to attract attention.

:::

### Interactions

What people can do with the dashboard.

| | Pattern | What it is |
| --- | --- | --- |
| <img src="/svgs/data-viz/patterns/int-exploration.svg" alt="" width="44" height="44"> | **Exploration** | Explore data and how it relates, with linked views and tooltips |
| <img src="/svgs/data-viz/patterns/int-navigation.svg" alt="" width="44" height="44"> | **Navigation** | Move between pages and views, with tabs, links or buttons |
| <img src="/svgs/data-viz/patterns/int-personalization.svg" alt="" width="44" height="44"> | **Personalization** | Add, resize or reorder what is shown |
| <img src="/svgs/data-viz/patterns/int-filter.svg" alt="" width="44" height="44"> | **Filter and focus** | Search or filter down to what is relevant |

::: details Interactions in detail

**Exploration** interactions allow users to explore data elements and the relations between them. Exploration can take many forms, including *brushing and linking*, which links data representations across different views, and *detail-on-demand*, which provides additional information through pop-ups or tooltips.

**Navigation** interactions let designers direct users through facets of information in a particular order. Interaction elements can be used to navigate between dashboard components and layout structures (e.g., pages, tabs). Techniques and elements such as *scrolling*, *navigation buttons* or *tab links* create a journey through which viewers explore the information. Navigation can be *constrained*, following a particular sequence, or *unconstrained*, allowing free navigation. Examples of navigation interactions include:

- **Tabs** that tell the user what content is available and allow navigation between views.
- **Links** that support navigation through clickable visual elements (e.g., charts, titles, clickable text).
- **Navigation buttons** that let users move forwards or backwards through the pages of a dashboard, in or out of sequence.
- **Animated transitions** that advance through dashboard pages automatically, like a slide show.

**Personalization** interactions allow users to redefine and reconfigure the information shown in a dashboard. For example, users may be able to add new representations (e.g., by choosing a new data feature to visualize), resize dashboard elements, or reorder existing elements. Such interactions can lead to more specialized, bespoke dashboard configurations, where viewers engage more actively with the content after the dashboard is designed and deployed.

**Filter and Focus** interactions allow users to find or focus on specific data, e.g., by searching for particular data values or applying filter criteria so that only relevant information remains. These interactions are typically provided by user interface elements such as text fields, checkboxes, radio buttons and range sliders.

:::

## Composition patterns

How those components fit together on screen.

### Screenspace

How to fit the content, from the most concise to the least.

| | Pattern | What it is |
| --- | --- | --- |
| <img src="/svgs/data-viz/patterns/space-screenfit.svg" alt="" width="44" height="44"> | **Screenfit** | Everything is visible at once |
| <img src="/svgs/data-viz/patterns/space-overflow.svg" alt="" width="44" height="44"> | **Overflow** | One page that scrolls past the screen |
| <img src="/svgs/data-viz/patterns/space-detail.svg" alt="" width="44" height="44"> | **Detail on demand** | More detail appears when people ask for it |
| <img src="/svgs/data-viz/patterns/space-parameterized.svg" alt="" width="44" height="44"> | **Parameterized** | People choose which data is shown |
| <img src="/svgs/data-viz/patterns/space-pages.svg" alt="" width="44" height="44"> | **Multiple pages** | Content is split across pages, one shown at a time |

::: details Screenspace in detail

**Screenfit** dashboards are fully visible on screen and all information is visible at all times. No interaction is needed to view any of the dashboard content, as all information fits on screen and is available at a glance.

**Overflow** designs allow a dashboard to exceed the available screen boundaries, so that additional content is rendered off-screen and is revealed as the user scrolls. This approach allows all dashboard views to be made available on a single page, even if not all are visible on screen at once.

**Detail-on-demand** interactions allow dashboards to reduce the amount of information shown on screen at once, by revealing more details only when the user asks (for example, using tooltips or pop-ups).

**Parameterized** dashboards allow users to control what content is currently shown on screen. We found several approaches for providing dashboard parameters, including checkboxes, drop-down menus, lists and search fields for filtering data, sliders and pickers for selecting date ranges, or radio buttons and switches for changing the data. These typically allow users to choose which data is shown through the dashboard widgets.

**Multiple page** dashboards are composed of elements distributed across several pages, with one page shown on screen at a time; here, 'page' refers to a single composite view within a dashboard and does not necessarily mean, e.g., distinct web pages. There were many strategies for presenting an overview of available dashboard pages and allowing viewers to navigate between them, including *tabs*, *navigation buttons* and *links*.

:::

### Structure

How the pages relate to each other.

| | Pattern | What it is |
| --- | --- | --- |
| <img src="/svgs/data-viz/patterns/struct-single.svg" alt="" width="44" height="44"> | **Single page** | Everything is on one page |
| <img src="/svgs/data-viz/patterns/struct-hierarchical.svg" alt="" width="44" height="44"> | **Hierarchical** | Pages drill down from summary to detail |
| <img src="/svgs/data-viz/patterns/struct-parallel.svg" alt="" width="44" height="44"> | **Parallel** | Pages sit at the same level, each showing a different facet |
| <img src="/svgs/data-viz/patterns/struct-open.svg" alt="" width="44" height="44"> | **Open** | Pages are only loosely related |
| <img src="/svgs/data-viz/patterns/struct-semantic.svg" alt="" width="44" height="44"> | **Semantic** | Pages follow the subject, such as divisions of a company |

::: details Structure in detail

**Single Page:** a dashboard presents all information on one page, e.g., using *screenfit* or *overflow* to utilise available screenspace.

**Hierarchical**: a dashboard has multiple pages organized in a hierarchy that implies a structured relationship between pages and the information they convey. Dashboard pages at adjacent levels of the hierarchy might, for example, differ in the amount of detail they show and support users in *drilling down* to greater levels of detail (e.g., abstract representations in a top-level page vs detailed representations in a low-level page). Dashboard pages from the same level of the hierarchy will typically be related in some way (e.g., a top-level page showing data from a whole country, with multiple lower-level pages showing data from the individual regions of that country).

**Parallel**: a dashboard has information distributed across multiple pages, all considered to be at the same 'level' with no hierarchical relationships between them. For example, each page might represent distinct facets of the data set. Navigation between pages is typically unconstrained via top-level navigation widgets like *tabs* or *links*.

**Open**: a dashboard has multiple pages but with less rigid relationships between them. Contrast with a *hierarchical* or *parallel* dashboard structure, where there are more clearly defined relationships between pages and the data information they show.

**Semantic**: a dashboard with multiple pages, whose relationships are determined by the semantics of the information being shown. For example, a dashboard for an organization may have pages relating to distinct divisions within the company, with pages following the operational structure of those divisions.

:::

### Page layout

How widgets are arranged on a page. Layouts can be combined.

| | Pattern | What it is |
| --- | --- | --- |
| <img src="/svgs/data-viz/patterns/layout-open.svg" alt="" width="44" height="44"> | **Open** | Widgets of any size, with no strong order |
| <img src="/svgs/data-viz/patterns/layout-table.svg" alt="" width="44" height="44"> | **Table** | Rows and columns that each mean something, for direct comparison |
| <img src="/svgs/data-viz/patterns/layout-stratified.svg" alt="" width="44" height="44"> | **Stratified** | The most important information at the top |
| <img src="/svgs/data-viz/patterns/layout-grouped.svg" alt="" width="44" height="44"> | **Grouped** | Related widgets are visibly grouped |
| <img src="/svgs/data-viz/patterns/layout-schematic.svg" alt="" width="44" height="44"> | **Schematic** | Widgets placed to match something real, such as a map |

::: details Page layout in detail

**Open Layouts:** widgets of different sizes and aspect ratios are laid out in an open way without apparent specific rules. Often these widgets are aligned at a grid following classical design guidelines. There is no strong semantic associated with the location and adjacency of widgets and each widget seems to have equal importance. Widgets can be arranged closely if they are related (e.g., first and second vaccine dose) or they have similar visual types for aesthetics reason (e.g., top rows are all gauges and bottom rows are all line charts). Tiled layouts invite reordering and adjustment of widgets by the user.

**Table Layouts:** these align widgets (or groups of widgets) into columns and rows, each with a specific semantic and inducing a repetition of information and visual encoding. Rows and columns can represent facets of the data set such as time, data elements, or any other grouping. Table layouts make it easy to retrieve and relate specific information in a multidimensional dataset. Usually, the visual content along a column uses the same visual encoding. Table layouts imply direct comparison and juxtaposition of information across widgets.

**Stratified Layouts:** these emphasize a top-down ordering of widgets and their information. For example, dashboards may show general high-level information along the top, while showing more detailed information further down. A strata layout can be used to emphasize some information (e.g., further up) over other information (e.g., further down).

**Grouped Layouts:** these visibly group two or more widgets with a specific relation. For example, using dividing lines, whitespace borders, or shaded background regions to emphasize grouping of related widgets. A dashboard with clear explicit grouping may help viewers observe the data more easily, especially for intended public audience.

**Schematic Layouts:** these place widgets in a dashboard informed by some external property such as a physical layout or other types of schematic relationships (e.g., widgets placed on a map to represent geographic location of data points). Such dashboards can leverage a user's spatial/geographical/etc knowledge to support visual analytics tasks.

:::

### Color

What color is used for.

| | Pattern | What it is |
| --- | --- | --- |
| <img src="/svgs/data-viz/patterns/color-distinct.svg" alt="" width="44" height="44"> | **Distinct** | A different color for each widget or data type |
| <img src="/svgs/data-viz/patterns/color-shared.svg" alt="" width="44" height="44"> | **Shared** | One palette across the dashboard, such as brand colors |
| <img src="/svgs/data-viz/patterns/color-encoding.svg" alt="" width="44" height="44"> | **Data encoding** | Color shows categories or scales in the data |
| <img src="/svgs/data-viz/patterns/color-semantic.svg" alt="" width="44" height="44"> | **Semantic** | Color carries meaning, such as red for negative |
| <img src="/svgs/data-viz/patterns/color-emotive.svg" alt="" width="44" height="44"> | **Emotive** | Color sets a mood |

::: details Color in detail

**Distinct** color schemes use unique colors (or colour palettes) for different widgets or data types.

**Shared** color schemes use a shared color palette across all dashboard components (e.g., re-using colours to conform with branding).

**Data Encoding** color schemes use colour to encode categories or scales within the data.

**Semantic** color schemes use color to indicate specific semantics about the data. This requires a mapping between data indicators and a real-life outcome with semantic connotations, e.g., traffic light schemes, green/red for positive/negative sentiment, etc.

**Emotive** color schemes can be a powerful means to add aesthetic strength and develop an emotive response in viewers.

:::

## Source

Adapted from [Dashboard Design Patterns](https://github.com/dashboarddesignpatterns/dashboarddesignpatterns.github.io/blob/main/patterns.md), based on Bach et al. (2023), [Dashboard Design Patterns](https://arxiv.org/abs/2205.00757), *IEEE Transactions on Visualization and Computer Graphics*, 29(1), 342–352.
