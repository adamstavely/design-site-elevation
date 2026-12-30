// The Dashboard patterns cheatsheets (scripts/build-dashboard-illustrations.mjs)
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { PATTERN_GROUPS } from '../docs/.vitepress/theme/design-blocks/data-viz/data/dashboardPatterns.js';

describe.each(['cheatsheet-compact', 'cheatsheet-vertical'])('%s', (file) => {
  const svg = readFileSync(resolve(__dirname, `../public/svgs/data-viz/figures/${file}.svg`), 'utf8');
  const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
  // A name on two lines is two pieces of text in a row
  const words = [...doc.querySelectorAll('text')].map((text) => text.textContent).join(' ');

  it('matches the page: run the script after changing dashboardPatterns.js', () => {
    PATTERN_GROUPS.forEach(({ name, question, patterns, scale }, index) => {
      expect(doc.querySelector('desc').textContent).toContain(`${index + 1}. ${name}. ${question}`);
      for (const pattern of patterns) expect(words).toContain(pattern.name);
      if (scale) expect(words).toContain(scale.more);
    });
    expect(words).toContain(`${PATTERN_GROUPS.flatMap((group) => group.patterns).length} patterns`);
    expect(words).toContain('Adapted from');
  });
  it('has plain colors for design tools that don’t know light-dark()', () => {
    const [plain, themed] = doc.querySelector('style').textContent.split('@supports');
    expect(plain).not.toContain('light-dark');
    expect(themed).toContain('light-dark');
    expect(svg.replace(/<style>[\s\S]*?<\/style>/, '')).not.toContain('light-dark');
    const styled = new Set([...plain.matchAll(/\.([\w-]+)\{/g)].map(([, name]) => name));
    for (const shape of doc.querySelectorAll('[class]')) expect(styled, shape.getAttribute('class')).toContain(shape.getAttribute('class'));
  });
});
