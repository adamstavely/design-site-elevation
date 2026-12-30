// What the Loupe page (/components/loupe, views/LoupeTool.vue) says. The tool
// itself is components/LoupeTool.vue: when it changes, change this too.
import { citations } from './citations.js';

const checked = '2026-12-30';
const wcag = (name, path) => ({
  title: `Understanding Success Criterion ${name}`,
  publisher: 'W3C Web Accessibility Initiative',
  url: `https://www.w3.org/WAI/WCAG22/Understanding/${path}.html`,
  use: 'Referenced',
  checked,
});
const { readItem, cited } = citations({ reflow: wcag('1.4.10: Reflow', 'reflow'), keyboard: wcag('2.1.1: Keyboard', 'keyboard') }, 'loupePage');

/** The screen sizes Loupe knows, and the window the pictures show */
export const SIZES = [
  { name: 'Small', width: 640 },
  { name: 'Medium', width: 768 },
  { name: 'Large', width: 1024 },
  { name: 'Extra Large', width: 1280 },
  { name: '2X Large', width: 1536 },
];
export const EXAMPLE = { width: 1114, height: 760 };

export const KEY_POINTS = ['Point at anything to see which component it is', 'See which screen size you’re on', 'Check how a page is laid out'];

/** In the order of the numbers in the pictures */
export const PARTS = [
  ['Ruler', 'Where the layout changes, and how wide you are now. On from the start'],
  ['Highlight', 'A blue box around each component. On from the start'],
  ['Details', 'Its name, where it lives, and three links'],
  ['Panel', 'Turn each part on or off. The layout inspector starts off'],
];

/** Where a component's details link to */
export const LINKS = [
  { icon: 'book-open', title: 'Style guide', inPanel: 'style guide', body: 'How to use it' },
  { icon: 'github', title: 'GitHub', inPanel: 'GitHub', body: 'How it’s built' },
  { icon: 'figma', title: 'Figma', inPanel: 'Figma', body: 'How it’s drawn' },
];

export const SIZE_TIPS = ['Active means the page is at least that wide', 'Pick a width to open the page at it', 'It opens in a new window, so allow pop-ups'];

export const LAYOUTS = [
  { kind: 'Grid', tone: 'accent', selector: '.cards', spacing: 'Gap 16px' },
  { kind: 'Flex', tone: 'success', selector: '.top-nav', spacing: 'Row, gap 8px' },
];

export const PANEL_PARTS = [
  ['Size', 'Your window, and the size it counts as'],
  ['Component highlights', 'Blue boxes. On from the start'],
  ['Breakpoint ruler', 'Widths along the top. On from the start'],
  ['Layout inspector', 'Grids and flex boxes. Off until you turn it on'],
  ['Breakpoints', 'Which sizes are active'],
];

export const CODE = `<nav
  data-ds-component="breadcrumbs"
  data-ds-path="@design-system/components/breadcrumbs"
>`;
export const ATTRIBUTES = [
  ['data-ds-component', 'Its name. Loupe can’t find it without one'],
  ['data-ds-path', 'Where to import it from. You can leave this out'],
];

export const EVERYONE = [
  { icon: 'zoom-in', title: 'Check a narrow screen', body: 'At 320 pixels wide, nothing should need to scroll sideways', cite: 'reflow' },
  { icon: 'keyboard', title: 'Use the ruler without a mouse', body: 'Press Tab to reach a width, then Enter to open the page at it', cite: 'keyboard' },
  { icon: 'list-ordered', title: 'Check the order', body: 'If the layout inspector shows a grid, make sure the page still reads in order' },
].map(readItem);

export const SOURCES = cited();
