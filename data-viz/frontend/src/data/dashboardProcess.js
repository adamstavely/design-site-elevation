/** The Dashboard design process guide's worked example. Maya and her offices are made up. */
export const PLAN = [
  { id: 'who', label: 'Who is it for?', hint: 'One real person, not “everyone”', value: 'Maya, who runs the permit offices' },
  { id: 'decide', label: 'What will they decide?', hint: 'Start with a verb', value: 'Choose which office gets more staff' },
  { id: 'where', label: 'Where will they see it?', hint: 'The screen, and how long they have', value: 'A laptop, five minutes each Monday' },
  { id: 'know', label: 'What do they already know?', hint: 'About the data, and about charts', value: 'The offices, very well. Charts, a little' },
  { id: 'question', label: 'What’s the one question it answers?', hint: 'If you have three, you may need three pages', value: 'Which office is falling behind, and why?', wide: true },
];

/** Six choices, each with the pattern group (data/dashboardPatterns.js) to choose from. `id` is its address on the page. */
export const CHOICES = [
  { id: 'data', group: 'Data', question: 'What do they need to know?', here: 'Keep what helps that decision. Leave out the rest.', alt: 'Kept: permits waiting, days to decide, and change since last month. Left out: every permit’s history, and fees collected.' },
  { id: 'structure', group: 'Structure', question: 'One page, or several?', here: 'Two pages. One gives the answer, the other gives the reason.', alt: 'All offices gives the answer. It leads to one office, which gives the reason.' },
  { id: 'visuals', group: 'Visuals', question: 'What’s the clearest way to show each thing?', here: 'A number for the total. Bars to compare offices.', alt: 'A number: 9 days to decide, 2 more than May. Bars: Harbor takes 12 days, Elm 8 and Main 6.' },
  { id: 'layout', group: 'Layout', question: 'What should they see first?', here: 'Sketch it with boxes first. The answer goes at the top.', alt: 'A sketch: boxes for Waiting and Days to decide at the top, then Days by office, then All permits.' },
  { id: 'space', group: 'Space', question: 'Does it fit where they’ll see it?', here: 'On a tablet, the same parts stack in the same order.', alt: 'A sketch of a laptop with two boxes over two charts, beside a tablet with the same two boxes and the charts stacked.' },
  { id: 'interaction', group: 'Interaction', question: 'What do they need to change?', here: 'One menu is enough. Two would slow Maya down.', alt: 'The top of the dashboard, with one menu set to All offices. When it changes, a screen reader says: Showing Harbor, 22 permits.' },
];
