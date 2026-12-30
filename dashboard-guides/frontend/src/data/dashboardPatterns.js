/**
 * The 44 dashboard patterns in eight groups, each with the question it answers.
 * The Dashboard patterns guide lists them all, and the Dashboard design process
 * guide links to them. `id` is the group's address on the patterns page
 * (/data-viz/dashboard-patterns#structure): keep it, since other pages link there.
 * Each pattern's `drawing` is its file in public/svgs/data-viz/patterns.
 * `scale` names the two ends, when a group runs from more to less.
 */
export const PATTERN_GROUPS = [
  {
    id: 'data-information',
    name: 'Data',
    question: 'How much detail do people need?',
    scale: { more: 'More detail', less: 'Less detail' },
    tip: { title: 'Not sure?', body: 'Start with a derived value, like “2 more than May”. Offer the detail behind it.' },
    patterns: [
      { drawing: 'data-detailed', name: 'Detailed data', body: 'All of it, for people who want to explore' },
      { drawing: 'data-aggregated', name: 'Aggregated data', body: 'Lots of numbers added up or averaged' },
      { drawing: 'data-filtered', name: 'Filtered data', body: 'Part of the data, like the last 14 days' },
      { drawing: 'data-threshold', name: 'Thresholds', body: 'A number with a judgment: good, bad or neither' },
      { drawing: 'data-derived', name: 'Derived values', body: 'A number you work out, like a trend or a rate' },
      { drawing: 'data-individual', name: 'Individual values', body: 'One number that matters, like today’s total' },
    ],
  },
  {
    id: 'screenspace',
    name: 'Space',
    question: 'What if it doesn’t all fit?',
    scale: { more: 'See more at once', less: 'See less at once' },
    tip: { title: 'Comparing charts?', body: 'Don’t make it scroll. Use one screen, or several pages.[^process]' },
    patterns: [
      { drawing: 'space-screenfit', name: 'Screenfit', body: 'Everything on one screen' },
      { drawing: 'space-overflow', name: 'Overflow', body: 'One page that scrolls' },
      { drawing: 'space-detail', name: 'Detail on demand', body: 'More appears when people ask' },
      { drawing: 'space-parameterized', name: 'Parameterized', body: 'People choose what’s shown' },
      { drawing: 'space-pages', name: 'Multiple pages', body: 'One page at a time' },
    ],
  },
  {
    id: 'visual-representations',
    name: 'Visuals',
    question: 'Do they need the exact value, or the shape of it?',
    patterns: [
      { drawing: 'vis-numbers', name: 'Numbers', body: 'Large, for the few that matter most' },
      { drawing: 'vis-trend-arrows', name: 'Trend arrows', body: 'Up, down or no change' },
      { drawing: 'vis-pictograms', name: 'Pictograms', body: 'Small pictures that stand for an idea' },
      { drawing: 'vis-gauges', name: 'Gauges and progress bars', body: 'Where a value sits on a scale' },
      { drawing: 'vis-signature', name: 'Signature charts', body: 'Tiny charts that show a shape, with no labels' },
      { drawing: 'vis-detailed', name: 'Detailed charts', body: 'Axes and labels, to read exact values' },
      { drawing: 'vis-tables', name: 'Tables', body: 'Exact values, in rows and columns' },
      { drawing: 'vis-lists', name: 'Text lists', body: 'Words, not numbers' },
      { drawing: 'vis-maps', name: 'Maps', body: 'Data that belongs to a place' },
    ],
  },
  {
    id: 'meta-information',
    name: 'Context',
    question: 'What would make them trust it?',
    patterns: [
      { drawing: 'meta-source', name: 'Data source', body: 'Where the data comes from' },
      { drawing: 'meta-disclaimer', name: 'Disclaimer', body: 'What’s missing, or could mislead' },
      { drawing: 'meta-description', name: 'Description', body: 'What the dashboard shows' },
      { drawing: 'meta-update', name: 'Update information', body: 'When the data last changed' },
      { drawing: 'meta-annotation', name: 'Annotations', body: 'Notes that point out what matters' },
    ],
  },
  {
    id: 'structure',
    name: 'Structure',
    question: 'How do the pages connect?',
    patterns: [
      { drawing: 'struct-single', name: 'Single page', body: 'Everything on one page' },
      { drawing: 'struct-hierarchical', name: 'Hierarchical', body: 'An overview, then more detail' },
      { drawing: 'struct-parallel', name: 'Parallel', body: 'Equal pages, often in tabs' },
      { drawing: 'struct-semantic', name: 'Semantic', body: 'Pages follow the subject, like one for each office' },
      { drawing: 'struct-open', name: 'Open', body: 'Loosely connected pages' },
    ],
  },
  {
    id: 'page-layout',
    name: 'Layout',
    question: 'What should they see first?',
    patterns: [
      { drawing: 'layout-open', name: 'Open', body: 'No strict order. Each part matters equally' },
      { drawing: 'layout-table', name: 'Table', body: 'Rows and columns, to compare like with like' },
      { drawing: 'layout-stratified', name: 'Stratified', body: 'Most important at the top' },
      { drawing: 'layout-grouped', name: 'Grouped', body: 'Related parts sit together' },
      { drawing: 'layout-schematic', name: 'Schematic', body: 'Follows something real, like a map' },
    ],
  },
  {
    id: 'interactions',
    name: 'Interaction',
    question: 'What will they want to change?',
    patterns: [
      { drawing: 'int-exploration', name: 'Exploration', body: 'Look closer, or see how things connect' },
      { drawing: 'int-navigation', name: 'Navigation', body: 'Move between pages, tabs and links' },
      { drawing: 'int-personalization', name: 'Personalization', body: 'Add, resize or move parts' },
      { drawing: 'int-filter', name: 'Filter and focus', body: 'Show only what they need' },
    ],
  },
  {
    id: 'color',
    name: 'Color',
    question: 'What does each color mean?',
    patterns: [
      { drawing: 'color-shared', name: 'Shared', body: 'One set of colors for every part' },
      { drawing: 'color-distinct', name: 'Distinct', body: 'Different colors for different parts' },
      { drawing: 'color-encoding', name: 'Data encoding', body: 'Color stands for a group or an amount' },
      { drawing: 'color-semantic', name: 'Semantic', body: 'Color means good or bad' },
      { drawing: 'color-emotive', name: 'Emotive', body: 'Color sets a mood' },
    ],
  },
];

/** The group with this name, such as 'Data' */
export const patternGroup = (name) => PATTERN_GROUPS.find((group) => group.name === name);
