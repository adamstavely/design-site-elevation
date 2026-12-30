/**
 * The six types of dashboard, for the Types of dashboards guide. `id` is also
 * its drawing in public/svgs/data-viz/types and its address on the page
 * (/data-viz/types-of-dashboards#analytic). `notes` match the numbers on its
 * picture in components/data-viz/types.
 */
export const DASHBOARD_TYPES = [
  {
    id: 'static',
    name: 'Static',
    need: 'The same few numbers, often',
    picture: 'A static dashboard called Permits this month. Three numbers sit side by side: 48 waiting, 9 days to decide and 61 decided. Each has a trend arrow and a tiny chart. The date it was updated is underneath.',
    notes: [
      { title: 'Numbers', body: 'The few that people check every day' },
      { title: 'Trend arrows', body: 'Up or down since last time, in words too' },
      { title: 'Tiny charts', body: 'Show the shape, with no labels' },
      { title: 'One screen', body: 'Nothing to scroll, and nothing to press' },
    ],
    facts: ['A quick check, many times a day', 'People who already know what the numbers mean', 'People can’t ask it anything'],
  },
  {
    id: 'magazine',
    name: 'Magazine',
    need: 'The story behind the numbers',
    picture: 'A magazine dashboard called Why permits take longer this summer. A sentence of writing leads to a line chart of days to decide, with a note on it. More writing and a table of the three offices follow, and the page scrolls on.',
    notes: [
      { title: 'Headline', body: 'Says what the story is' },
      { title: 'Writing', body: 'Explains what happened, and why' },
      { title: 'Full charts', body: 'Show the point the writing just made' },
      { title: 'Notes on the data', body: 'Point to the part that matters' },
      { title: 'Tables', body: 'Give the exact numbers' },
      { title: 'Scrolling', body: 'People read it from top to bottom' },
    ],
    facts: ['Explaining what happened, and why', 'People who are new to the subject', 'Someone has to keep the story up to date'],
  },
  {
    id: 'infographic',
    name: 'Infographic',
    need: 'A few facts to remember',
    picture: 'An infographic called Permits in the first half of 2026. It says 7 in 10 permits were decided within ten days, with seven of ten small pages in blue. Under it, a chart of permits waiting has a note: busiest in April, 57. The page scrolls on.',
    notes: [
      { title: 'One main fact', body: 'Large, and in plain words' },
      { title: 'Small pictures', body: 'Help people see how much it is' },
      { title: 'Notes on the data', body: 'Point to the part that matters' },
      { title: 'Scrolling', body: 'One fact after another, on a long page' },
    ],
    facts: ['A yearly or monthly summary', 'People who’ll only see it once', 'It’s slow to update. Use it for data that rarely changes'],
  },
  {
    id: 'mini',
    name: 'Mini',
    need: 'A glance, inside another page',
    picture: 'A page called Apply for a building permit, with a small panel at the side. The panel shows 9 days to decide, a tiny chart, a menu of offices and a link to the dashboard.',
    notes: [
      { title: 'A small panel', body: 'Beside what people came to do' },
      { title: 'One number', body: 'The one that helps them here' },
      { title: 'A choice of what to show', body: 'One menu at most' },
      { title: 'A link to the rest', body: 'For anyone who wants the full dashboard' },
    ],
    facts: ['A glance, while doing something else', 'People in the middle of a task', 'There’s room for very little'],
  },
  {
    id: 'analytic',
    name: 'Analytic',
    need: 'To compare and dig in',
    picture: 'An analytic dashboard called Permits, with tabs for Waiting, Decided and Staff and a menu set to Harbor. A line chart shows permits waiting by month. A bar chart shows days by office, with a detail that says Harbor: 22 waiting. A table lists the Harbor permits.',
    notes: [
      { title: 'Tabs', body: 'Move between pages of the same dashboard' },
      { title: 'Filter', body: 'Changes every chart at once' },
      { title: 'Full charts', body: 'With labels, to read exact values' },
      { title: 'Details', body: 'Appear when people point at a bar, or reach it by keyboard', source: 'keyboard' },
      { title: 'Table', body: 'The records behind the charts' },
      { title: 'No scrolling', body: 'It’s hard to compare what you can’t see', source: 'types' },
    ],
    facts: ['Comparing, and finding out why', 'People who have their own questions', 'Every filter and detail has to work by keyboard'],
  },
  {
    id: 'repository',
    name: 'Repository',
    need: 'To find and download data',
    picture: 'A repository called City data, with a search box, tabs for Permits, Parks and Roads, and a line that says where the data comes from. Six small charts follow, each with a download link, and the page scrolls on.',
    notes: [
      { title: 'Search', body: 'People arrive looking for something' },
      { title: 'Tabs', body: 'One for each subject' },
      { title: 'Where the data comes from', body: 'And when it was last updated' },
      { title: 'Lots of charts', body: 'One for each set of data' },
      { title: 'Downloads', body: 'So people can use the data elsewhere' },
      { title: 'Scrolling', body: 'Everything is on one long page' },
    ],
    facts: ['Finding and downloading data', 'People who want to do their own analysis', 'It’s hard to compare charts'],
  },
];

/** Two families, by who decides what people see */
export const TYPE_FAMILIES = [
  { icon: 'megaphone', title: 'You tell people something', body: 'You choose the data, the charts and the message.[^segel]', types: ['static', 'magazine', 'infographic', 'mini'] },
  { icon: 'search', title: 'People find their own answers', body: 'You offer a lot. They look for what they need.[^segel]', types: ['analytic', 'repository'] },
];

/** The patterns each type uses, by the types' ids */
export const TYPE_PATTERNS = [
  ['Numbers', ['static', 'repository']],
  ['Trend arrows', ['static']],
  ['Tiny charts', ['static']],
  ['Full charts', ['magazine', 'analytic', 'repository']],
  ['Tables', ['magazine', 'analytic']],
  ['Notes on the data', ['magazine', 'infographic']],
  ['Small pictures', ['infographic']],
  ['Where the data comes from', ['repository']],
  ['A choice of what to show', ['mini', 'analytic']],
  ['Scrolling', ['magazine', 'infographic', 'repository']],
  ['Tabs', ['analytic', 'repository']],
  ['Links to other pages', ['mini', 'analytic', 'repository']],
];
