// Color scale maths: steps meet the target contrast, every stop is used, and
// qualitative scales keep the colors as given.
import { nextTick } from 'vue';
import { afterEach, describe, expect, it, vi } from 'vitest';
import chroma from 'chroma-js';
import ColorScaleGenerator from '../src/views/ColorScaleGenerator.vue';
import { deltaE2000 } from '../src/utils/colourCompare.js';
import { contrastRatio, divergingScale, findColorAtContrast, qualitativeScale, singleColorSequentialScale } from '../src/utils/colourScale.js';
import { mountView } from './helpers/mountView.js';

vi.mock('../src/components/DocumentationDrawer.vue', () => ({ default: { render: () => null } }));

const WHITE = '#ffffff';
const chromaHue = (c) => chroma(c).lch()[2];

describe('Color scale maths', () => {
  it('only accepts colours at or above the target contrast (was 4.49 for 4.5)', () => {
    for (const base of ['#3b82f6', '#10b981', '#ef4444', '#f59e0b', '#8b5cf6', '#808080', '#ec4899']) {
      for (const target of [3, 4.5, 7]) {
        const c = findColorAtContrast(base, WHITE, target);
        expect(contrastRatio(c, WHITE), `${base} @ ${target}`).toBeGreaterThanOrEqual(target);
        expect(contrastRatio(c, WHITE)).toBeLessThan(target + 0.15);
      }
    }
    // On a dark background it goes lighter
    expect(contrastRatio(findColorAtContrast('#3b82f6', '#111111', 7), '#111111')).toBeGreaterThanOrEqual(7);
  });

  it('includes the base colour in a one-colour sequential scale', () => {
    const scale = singleColorSequentialScale('#3b82f6', WHITE, 4.5, 9);
    expect(scale).toHaveLength(9);
    expect(scale).toContain('#3b82f6');
    const ratios = scale.map((c) => contrastRatio(c, WHITE));
    ratios.slice(1).forEach((r, i) => expect(r).toBeGreaterThan(ratios[i]));
    expect(ratios.at(-1)).toBeGreaterThanOrEqual(4.5);
    // A base with more contrast than the target still appears, at the end
    expect(singleColorSequentialScale('#1e3a8a', WHITE, 3, 5).at(-1)).toBe('#1e3a8a');
  });

  it('honours every stop in a diverging scale', () => {
    const scale = divergingScale(['#3b82f6', '#10b981', '#ef4444'], WHITE, 4.5, 9);
    expect(scale).toHaveLength(9);
    expect(scale[4]).toBe('#10b981'); // the middle stop is the centre
    expect(contrastRatio(scale[0], WHITE)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(scale[8], WHITE)).toBeGreaterThanOrEqual(4.5);

    // Four stops: the inner stops' hues show up on their arms
    const four = divergingScale(['#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444'], WHITE, 3, 9);
    expect(four[4]).toBe(WHITE);
    const hue = (c) => Math.round(chromaHue(c));
    expect(Math.abs(hue(four[3]) - hue('#8b5cf6'))).toBeLessThan(15);
    expect(Math.abs(hue(four[5]) - hue('#f59e0b'))).toBeLessThan(15);

    // Two stops still meet at the background
    const two = divergingScale(['#3b82f6', '#ef4444'], WHITE, 4.5, 7);
    expect(two[3]).toBe(WHITE);
  });

  it('keeps every qualitative colour as given', () => {
    const colours = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
    expect(qualitativeScale(colours, 3)).toEqual(colours);
    const padded = qualitativeScale(colours, 8);
    expect(padded.slice(0, 5)).toEqual(colours);
    expect(padded).toHaveLength(8);
    expect(new Set(padded).size).toBe(8);
    padded.slice(5).forEach((c) => colours.forEach((u) => expect(deltaE2000(c, u)).toBeGreaterThan(10)));
  });

  describe('page', () => {
    let page;
    afterEach(() => page?.unmount());

    it('shows qualitative colours unchanged and describes the simulation honestly', async () => {
      HTMLCanvasElement.prototype.getContext = () => null;
      page = await mountView(ColorScaleGenerator, { path: '/tools/color-scale' });
      page.state.scaleType = 'qualitative';
      page.state.setSetting('steps', 3);
      await nextTick();
      expect(page.state.generatedScale).toEqual(['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']);
      expect(document.body.textContent).not.toContain('ordered by hue and saturation');

      page.state.scaleType = 'sequential';
      page.state.setSetting('steps', 9);
      await nextTick();
      expect(page.state.generatedScale).toContain('#3b82f6');
    });
  });
});
