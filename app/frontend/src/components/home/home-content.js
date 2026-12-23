/**
 * Every word and link in the homepage's lists. To change what the homepage
 * says or where it goes, edit this file; the layout doesn't need to change.
 * `art` is a SpotArt name (src/assets/illustrations/spot/<art>.svg).
 */

export const roles = [
  {
    id: 'designers',
    title: 'For designers',
    body: 'Visual tools, design assets and a smooth path from design to code.',
    art: 'site/for-designers',
    heading: 'Design with the system',
    cta: { label: 'Explore designer tools', to: '/for-designers' },
    links: [
      { title: 'Palette builder', to: '/palette-builder', art: 'foundations/color-palettes', body: 'Build a palette and check its contrast' },
      { title: 'Icon library', to: '/design-assets/icons', art: 'foundations/icon-library', body: 'Search, customize and download icons' },
      { title: 'Design sync', to: '/design-sync', art: 'site/design-sync', body: 'Compare a design file with the library' },
    ],
  },
  {
    id: 'developers',
    title: 'For developers',
    body: 'Components, APIs, snippets and testing to build faster.',
    art: 'site/for-developers',
    heading: 'Build with the system',
    cta: { label: 'Explore developer tools', to: '/for-developers' },
    links: [
      { title: 'Component library', to: '/components', art: 'foundations/components', body: 'Every component, with status and code' },
      { title: 'Component testing', to: '/components/testing', art: 'foundations/component-testing', body: 'Unit, accessibility and visual tests' },
      { title: 'Design system API', to: '/api', art: 'site/design-system-api', body: 'REST routes, SDK and command line' },
    ],
  },
  {
    id: 'researchers',
    title: 'For researchers',
    body: 'HCD methods, studies and insights that inform design decisions.',
    art: 'research/for-researchers',
    heading: 'Research with the system',
    cta: { label: 'Explore research tools', to: '/for-researchers' },
    links: [
      { title: 'Research methods', to: '/hcd/research-methods', art: 'research/research-methods', body: 'Which method answers which question' },
      { title: 'Journey maps', to: '/research/journey-maps', art: 'research/journey-maps', body: 'Where people go, and get stuck' },
      { title: 'Research insights', to: '/research/insights', art: 'research/research-insights', body: 'Needs and pain points, prioritized' },
    ],
  },
];

/** `preview` picks the sample drawn on the card, in HomeToolPreview.vue */
export const tools = [
  { title: 'Color contrast checker', to: '/tools/color-contrast', preview: 'contrast', body: 'Check color pairs against WCAG.' },
  { title: 'APCA calculator', to: '/tools/apca-calculator', preview: 'apca', body: 'Perceptual contrast for modern readability.' },
  { title: 'Color scale generator', to: '/tools/color-scale', preview: 'ramp', body: 'Build even, accessible tonal ramps.' },
  { title: 'Font scale', to: '/tools/font-scale', preview: 'type', body: 'Generate a modular type scale.' },
  { title: 'Chart builder', to: '/tools/chart-builder', preview: 'chart', body: 'Make on-brand charts from your data.' },
  { title: 'Gradient generator', to: '/tools/gradient-generator', preview: 'gradient', body: 'Compose gradients from system colors.' },
];

export const more = [
  { title: 'AI', to: '/ai', art: 'ai/artificial-intelligence', body: 'Patterns and components for AI experiences.' },
  { title: 'Laws of UX', to: '/hcd/laws-of-ux', art: 'site/laws-of-ux', body: 'The psychology behind good interfaces.' },
  { title: 'Contribute', to: '/getting-started/contribute', art: 'site/contribute', body: 'Propose, build and improve the system.' },
  { title: 'Roadmap', to: '/roadmap', art: 'site/roadmap-feedback', body: "See what's next and share feedback." },
];

/**
 * What the button drawing says for each choice. The sizes are UiButton's own
 * (min-h-11 px-5, min-h-8 px-3.5); tests/home.test.js fails if they change.
 */
export const buttonVariants = [
  { value: 'primary', label: 'Primary', fill: 'accent', text: 'ink-on-accent', fillClass: 'bg-accent', textClass: 'bg-ink-on-accent', note: 'The main action' },
  { value: 'secondary', label: 'Secondary', fill: 'surface-control', text: 'ink', fillClass: 'bg-surface-control', textClass: 'bg-ink', note: 'Other actions' },
  { value: 'ghost', label: 'Ghost', fill: 'transparent', text: 'ink-secondary', fillClass: 'bg-transparent', textClass: 'bg-ink-secondary', note: 'Fills on hover' },
];
export const buttonSizes = [
  { value: 'sm', label: 'Small', height: 32, padding: 14, note: 'For tight spaces' },
  { value: 'md', label: 'Medium', height: 44, padding: 20, note: 'Easy to tap' },
];
