// The component pages (/components/<slug>), in menu order. Each is one file in
// data/components/, and ComponentDetail.vue draws them all the same way. Add a
// page by adding its file here: COMPONENT_TEMPLATE_GUIDE.md has the steps.
//
// In a line of text, `code` goes in backticks and [key] cites a source from SOURCES.
import textInput from './components/textInput.js';
import { citations } from './citations.js';

const checked = '2026-12-30';
const wcag = (name, path) => ({
  title: `Understanding Success Criterion ${name}`,
  publisher: 'W3C Web Accessibility Initiative',
  url: `https://www.w3.org/WAI/WCAG22/Understanding/${path}.html`,
  use: 'Referenced',
  checked,
});

/** Open the link and update `checked` when you edit a page that cites it */
const SOURCES = {
  labels: wcag('3.3.2: Labels or Instructions', 'labels-or-instructions'),
  errors: wcag('3.3.1: Error Identification', 'error-identification'),
  focus: wcag('2.4.7: Focus Visible', 'focus-visible'),
  color: wcag('1.4.1: Use of Color', 'use-of-color'),
  contrast: wcag('1.4.11: Non-text Contrast', 'non-text-contrast'),
  autofill: wcag('1.3.5: Identify Input Purpose', 'identify-input-purpose'),
};

/** Numbers the sources in the order the page's sections show them */
const numbered = (page) => {
  const { read, readItem, cited } = citations(SOURCES, page.slug);
  const anatomy = { ...page.anatomy, notes: page.anatomy.notes.map(([title, body]) => [title, read(body)]) };
  const states = page.states.map((state) => ({ ...state, see: read(state.see), hear: read(state.hear), code: read(state.code) }));
  const settings = page.settings.map((setting) => ({ ...setting, text: read(setting.text) }));
  const everyone = page.everyone.map(readItem);
  return { ...page, anatomy, states, settings, everyone, sources: cited() };
};

export const componentPages = [textInput].map(numbered);

export const componentPageForSlug = (slug) => componentPages.find((page) => page.slug === slug) ?? null;

/** Every component with a page, in menu order, for Previous and Next. Color picker still has a page of its own */
export const COMPONENT_LINKS = [...componentPages.map(({ slug, title }) => ({ to: `/components/${slug}`, label: title })), { to: '/components/color-picker', label: 'Color picker' }];
