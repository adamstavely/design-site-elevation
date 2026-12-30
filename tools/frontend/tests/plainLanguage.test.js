// The plain-language checker: its rules, its reading level and its page.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { applyFix, EXAMPLE_TEXT, findIssues, markedParts, readingLevel, RULE_PAGES } from '../src/utils/plainLanguage.js';
import PlainLanguageChecker from '../src/views/PlainLanguageChecker.vue';
import { appRouter, brokenLinkReason } from './helpers/appRoutes.js';
import { mountView } from './helpers/mountView.js';

vi.mock('../src/components/DocumentationDrawer.vue', () => ({ default: { render: () => null } }));

const titles = (text) => findIssues(text).map(({ title }) => title);
const quotes = (text) => findIssues(text).map(({ quote }) => quote);

describe('the rules', () => {
  it.each([
    ['Utilize the form.', 'Use the form.'],
    ['Send it prior to Friday.', 'Send it before Friday.'],
    ['Reset the user’s password.', 'Reset your password.'],
    ['Log on to start.', 'Sign in to start.'],
  ])('fix %s', (before, after) => {
    const [issue] = findIssues(before);
    expect(applyFix(before, issue)).toBe(after);
  });
  it('match whole words only', () => {
    expect(titles('The supersufficient blogin was indeed good.')).toEqual([]);
  });
  it('flag a passive, but not every word ending in -ed', () => {
    expect(quotes('The form was checked. It is indeed good. There were hundred people.')).toEqual(['was checked']);
  });
  it('flag a short form once, unless it’s been spelled out or is well known', () => {
    expect(quotes('Send the RFP. The RFP is due.')).toEqual(['RFP']);
    expect(quotes('Send the request for proposal (RFP). The RFP is a PDF.')).toEqual([]);
  });
  it('flag a sentence over 25 words, and not one with a decimal or web address in it', () => {
    const words = (count) => Array.from({ length: count }, () => 'word').join(' ');
    expect(titles(`${words(25)}.`)).toEqual([]);
    expect(titles(`${words(26)}.`)).toEqual(['Split this sentence']);
    expect(titles(`${words(13)} 3.5 design.com ${words(12)}.`)).toEqual(['Split this sentence']);
    expect(titles(`${words(20)}\n${words(20)}`)).toEqual([]);
  });
  it('flag an emoji', () => expect(titles('Done 🎉')).toEqual(['Check this emoji']));
  it('give each place its own id, and the same words one key', () => {
    const [one, two] = findIssues('Obtain it, then obtain another. We obtain more.').slice(1);
    expect(one.key).toBe(two.key);
    expect(one.id).not.toBe(two.id);
  });
  it('link to pages that exist', () => {
    const router = appRouter();
    for (const { to } of Object.values(RULE_PAGES)) expect(brokenLinkReason(router, to)).toBeFalsy();
  });
  it('mark the text without changing it', () => {
    const parts = markedParts(EXAMPLE_TEXT, findIssues(EXAMPLE_TEXT));
    expect(parts.map(({ text }) => text).join('')).toBe(EXAMPLE_TEXT);
  });
});

describe('the reading level', () => {
  it('needs 30 words', () => {
    expect(readingLevel('Save your draft.')).toEqual({ words: 3, grade: null, sentenceLength: null });
    expect(readingLevel('')).toMatchObject({ words: 0, grade: null });
  });
  it('goes down as the words get simpler', () => {
    let text = EXAMPLE_TEXT;
    expect(readingLevel(text).grade).toBe(10);
    for (let issue; (issue = findIssues(text).find(({ fix }) => fix)); ) text = applyFix(text, issue);
    expect(readingLevel(text).grade).toBe(8);
  });
});

describe('the page', () => {
  let page;
  let el;
  beforeEach(async () => {
    page = await mountView(PlainLanguageChecker, { path: '/tools/plain-language' });
    el = page.vm.$el.parentElement;
  });
  afterEach(() => {
    page.unmount();
    vi.unstubAllGlobals();
  });
  const button = (name) => [...el.querySelectorAll('button')].find((node) => node.textContent.trim().startsWith(name));
  const press = async (name) => {
    button(name).click();
    for (let i = 0; i < 4; i++) await nextTick();
  };
  const title = () => el.querySelector('.panel h2[tabindex]').textContent;
  const type = async (value) => {
    const field = el.querySelector('textarea');
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await nextTick();
  };

  it('uses the blue hero, and one h1', () => {
    expect(el.querySelector('.hero-panel h1').textContent).toBe('Plain-language checker');
    expect(el.querySelectorAll('h1')).toHaveLength(1);
  });
  it('starts empty, then shows the grade and the first thing to change', async () => {
    expect(title()).toBe('Add some text to check');
    await press('Load an example');
    expect(el.textContent).toContain('Grade 10');
    expect(el.textContent).toContain('1 of 13 to change');
    expect(title()).toBe('Talk to the reader');
  });
  it('goes to the next and previous, and round from the first to the last', async () => {
    await press('Load an example');
    await press('Next');
    expect(el.textContent).toContain('2 of 13');
    expect(el.querySelector('.mark-on').textContent).toBe('be deactivated');
    await press('Previous');
    await press('Previous');
    expect(el.textContent).toContain('13 of 13');
  });
  it('carries on from the same place after a fix or an ignore, and brings ignored ones back', async () => {
    await press('Load an example');
    await press('Next');
    await press('Next');
    await press('Change to “on”');
    expect(el.querySelector('textarea').value).toContain('deactivated on expiry');
    expect(el.textContent).toContain('3 of 12');
    expect(title()).toBe('Split this sentence');
    await press('Ignore');
    expect(el.textContent).toContain('3 of 11');
    await press('Show 1 ignored');
    expect(el.textContent).toContain('3 of 12');
  });
  it('moves focus to the title when the button that was pressed has gone', async () => {
    await type('Obtain a form. Click here.');
    button('Change to “Get”').focus();
    await press('Change to “Get”');
    expect(document.activeElement.textContent).toBe('Say where the link goes');
    button('Ignore').focus();
    await press('Ignore');
    expect(document.activeElement.textContent).toBe('Nothing to change');
  });
  it('shows the issue at the caret, the word before the sentence around it', async () => {
    await press('Load an example');
    const field = el.querySelector('textarea');
    const at = field.value.indexOf('utilize') + 2;
    field.setSelectionRange(at, at);
    field.click();
    await nextTick();
    expect(el.querySelector('.panel').textContent).toContain('“utilize”');
  });
  it('says so when copying is blocked', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: () => Promise.reject(new Error('no')) } });
    await press('Load an example');
    await press('Copy text');
    expect(el.textContent).toContain('Your browser blocked copying');
  });
});
