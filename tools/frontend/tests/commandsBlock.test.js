// ::: commands on the guidance site: search and keyboard layout (docs/.vitepress/theme/design-blocks/enhance.js)
import { afterEach, beforeEach, expect, it } from 'vitest';
import { guideContainers } from '../docs/.vitepress/design-blocks/guide-blocks.js';
import { enhanceBlocks } from '../docs/.vitepress/theme/design-blocks/enhance.js';

const BODY = '### Read\n- Read the title | Insert T | Caps Lock T\n- Stop | Ctrl\n\n### Go to the next\n- Heading | H\n- Table | T';
let stop;
beforeEach(() => {
  const h = { inline: (text) => text, uid: (name) => `${name}-1` };
  document.body.innerHTML = guideContainers({}).commands('Find a command | Desktop | Laptop', BODY, h);
  stop = enhanceBlocks(document.body);
});
afterEach(() => {
  stop();
  document.body.innerHTML = '';
});
const shown = () => [...document.querySelectorAll('li')].filter((li) => !li.hidden && !li.closest('section').hidden).map((li) => li.firstElementChild.textContent);
const search = (words) => {
  const input = document.querySelector('input[type=search]');
  input.value = words;
  input.dispatchEvent(new Event('input', { bubbles: true }));
};

it('finds commands by what they do, their group or their keys, and says how many', () => {
  search('heading');
  expect(shown()).toEqual(['Heading']);
  expect(document.querySelector('[role=status]').textContent).toBe('1 command');
  search('go next');
  expect(shown()).toEqual(['Heading', 'Table']);
  search('insert');
  expect(shown()).toEqual(['Read the title']);
  search('nothing like this');
  expect(shown()).toEqual([]);
  expect(document.querySelector('.md-commands__none').hidden).toBe(false);
  search('');
  expect(shown()).toHaveLength(4);
  expect(document.querySelector('.md-commands__none').hidden).toBe(true);
});

it('switches the keys, and searches the ones that show', () => {
  search('insert');
  document.querySelectorAll('input[type=radio]')[1].click();
  expect(shown()).toEqual([]);
  search('caps');
  expect(shown()).toEqual(['Read the title']);
  expect([...document.querySelectorAll('li:first-child [data-layout]')].slice(0, 2).map((keys) => keys.hidden)).toEqual([true, false]);
});
