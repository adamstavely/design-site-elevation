/** The four things a dashboard trades between, for the Dashboard design tradeoffs guide */
export const SITUATIONS = [
  { id: 'wall', title: 'On a wall', fixed: 'Nobody can press it', alt: 'A wall screen with one large number: 48 permits waiting, 6 fewer than May.', todo: ['Show one screen, with large numbers', 'Leave out filters and tabs', 'Choose the one number that matters'] },
  { id: 'side', title: 'In a side panel', fixed: 'There’s very little space', alt: 'A page with a narrow panel at the side: 9 days to decide, a tiny chart, and a link to see more.', todo: ['Show one number and its trend', 'Link to the full dashboard', 'Let it grow when people make text bigger[^reflow]'] },
  { id: 'analysts', title: 'For analysts', fixed: 'They need the detail', alt: 'A dashboard with tabs, a menu of offices, a line chart by month and a bar chart by office, all on one screen.', todo: ['Use filters and tabs', 'Keep charts they compare on the same screen[^process]', 'Split it into pages before you let it scroll[^process]'] },
];

/** What to do more of when there's less of something. Each cell is what to do, or '' where the two are the same thing */
export const GIVE_UP = [
  { icon: 'maximize', less: 'Space', pages: 'Move some charts to a second page', summarizing: 'Show a total in place of a chart', interaction: 'Show details when people ask', space: '' },
  { icon: 'files', less: 'Pages', pages: '', summarizing: 'Give each page’s main number', interaction: 'Use one page with a filter', space: 'Let one page scroll' },
  { icon: 'sigma', less: 'Summarizing', pages: 'Give the detail its own page', summarizing: '', interaction: 'Let people open a number up', space: 'Make room for the full chart' },
  { icon: 'hand', less: 'Interaction', pages: 'Give each view its own page', summarizing: 'Choose the one number that matters', interaction: '', space: 'Show it all at once' },
];
