// The blue heroes use the same background and border as every other blue card, so they can't drift apart
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';

const read = (file) => readFileSync(resolve(__dirname, '..', file), 'utf8');

it.each([
  ['the app', read('src/styles/hero-panel.css'), read('src/components/ui/PageHeroPanel.vue')],
  ['the guidance site', read('docs/.vitepress/theme/design-blocks/DocHero.vue'), read('docs/.vitepress/theme/design-blocks/DocHero.vue')],
])('in %s, the hero takes its blue from the tokens', (_, colors, hero) => {
  expect(colors).not.toMatch(/--(tc-accent-subtle|app-accent-border):/);
  expect(hero).toContain('background: var(--tc-accent-subtle);');
  expect(hero).toContain('border: 1px solid var(--app-accent-border);');
});
