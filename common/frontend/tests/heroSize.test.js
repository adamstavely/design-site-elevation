// Every blue hero is one size, in the app and on the guidance site
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';

const read = (file) => readFileSync(resolve(__dirname, '..', file), 'utf8');
const app = read('src/components/ui/PageHeroPanel.vue');
const site = read('docs/.vitepress/theme/design-blocks/DocHero.vue');
/** The rules for one part of a hero, without colors or the space around it */
const rules = (file, part) => {
  const css = file.slice(file.indexOf('<style'));
  return [...css.matchAll(new RegExp(`\\${part} \\{([^}]*)\\}`, 'g'))].map(([, body]) => body.replace(/\/\*[\s\S]*?\*\/|--[\w-]+:[^;]*;|margin-bottom:[^;]*;/g, '').split(';').map((rule) => rule.trim()).filter(Boolean).sort());
};

it.each([
  ['the panel', '.hero-panel', '.doc-hero'],
  ['the title', '.hero-panel-title', '.doc-hero__title'],
  ['a long title', '.hero-panel-title-long', '.doc-hero__title--long'],
  ['the sentence', '.hero-panel-lead', '.doc-hero__lead'],
  ['the drawing', '.hero-panel-spot', '.doc-hero__spot'],
])('%s has the same sizes in both', (_, inApp, onSite) => {
  expect(rules(app, inApp).length).toBeGreaterThan(0);
  expect(rules(app, inApp)).toEqual(rules(site, onSite));
});

it('has one height, and the guidance site doesn’t change it for some pages', () => {
  expect(app.match(/min-height: 296px/g)).toHaveLength(1);
  expect(read('docs/.vitepress/theme/design-blocks/page-frame.css')).not.toMatch(/\.doc-hero__(spot|title|eyebrow) \{/);
});
