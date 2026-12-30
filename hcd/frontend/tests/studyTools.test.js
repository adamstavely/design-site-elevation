// Sample size, and task success and ease: the sums, the study being recorded, and both pages.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { answerConfirm, useConfirmRequest } from '../src/composables/useConfirm.js';
import { useTaskStudy } from '../src/composables/useTaskStudy.js';
import { easeInWords, likelyRange, marginOfError, peopleToFind, peopleToMeasure, rangeInWords, summarizeTask, worstFirst } from '../src/utils/studyMath.js';
import SampleSize from '../src/views/SampleSize.vue';
import TaskSuccess from '../src/views/TaskSuccess.vue';
import { appRouter, brokenLinkReason } from './helpers/appRoutes.js';
import { mountView } from './helpers/mountView.js';

vi.mock('../src/components/DocumentationDrawer.vue', () => ({ default: { render: () => null } }));

describe('the sums', () => {
  it('people to find problems', () => expect([3, 5, 10].map((n) => peopleToFind(1 / n))).toEqual([5, 9, 19]));
  it('people to measure', () => {
    expect([0.2, 0.15, 0.1].map(peopleToMeasure)).toEqual([21, 39, 93]);
    expect(marginOfError(39)).toBeLessThanOrEqual(0.15);
    expect(marginOfError(38)).toBeGreaterThan(0.15);
  });
  it('the likely range matches a published example: 7 of 10 is 39.2% to 89.7%', () => {
    const { low, high } = likelyRange(7, 10);
    expect(low).toBeCloseTo(0.392, 2);
    expect(high).toBeCloseTo(0.897, 2);
  });
  it('the range in words', () => {
    expect(rangeInWords(likelyRange(3, 9))).toBe('1 to 6 in 10');
    expect(rangeInWords(likelyRange(9, 9))).toBe('at least 7 in 10');
    expect(rangeInWords(likelyRange(0, 9))).toBe('at most 3 in 10');
    expect(rangeInWords({ low: 0.78, high: 0.82 })).toBe('about 8 in 10');
  });
  it('help doesn’t count as finished, and blanks don’t count as people', () => {
    const task = summarizeTask('A', [{ done: 'yes', ease: 6 }, { done: 'help', ease: 4 }, { done: 'no', ease: null }, { done: null, ease: null }]);
    expect(task).toMatchObject({ people: 3, finished: 1, helped: 1, ease: 5 });
  });
  it('the worst task comes first, the harder one if they tie, and tasks nobody tried are left out', () => {
    const task = (name, finished, ease) => ({ name, people: 4, finished, ease });
    expect(worstFirst([task('A', 4, 6), task('B', 2, 5), task('C', 2, 3), { name: 'D', people: 0 }]).map(({ name }) => name)).toEqual(['C', 'B', 'A']);
  });
  it('ease in words', () => {
    expect(easeInWords(null)).toBe('No ratings yet.');
    expect(easeInWords(3)).toMatch(/^Harder/);
    expect(easeInWords(5.5)).toMatch(/^About typical/);
    expect(easeInWords(6.4)).toMatch(/^Easier/);
  });
});

let page;
let el;
beforeEach(() => localStorage.clear());
afterEach(() => {
  page?.unmount();
  page = null;
});
const open = async (view, path) => {
  page = await mountView(view, { path });
  el = page.vm.$el.parentElement;
};
const settle = async () => {
  for (let i = 0; i < 6; i++) await nextTick();
};
const button = (name) => [...el.querySelectorAll('button')].find((node) => (node.getAttribute('aria-label') ?? node.textContent).trim().startsWith(name));
const press = async (name) => {
  button(name).click();
  await settle();
};
const answer = async (person, question, name) => {
  [...el.querySelectorAll(`[aria-label^="Person ${person}: ${question}"] [role="radio"]`)].find((node) => node.textContent.trim() === name).click();
  await settle();
};

describe('the study', () => {
  it('starts afresh when what was saved can’t be read', () => {
    localStorage.setItem('task-success-study', JSON.stringify({ people: 'nine' }));
    expect(useTaskStudy().study.value.people).toHaveLength(5);
  });
  it('never gives a new person someone else’s number', () => {
    const { study, addPerson, removePerson } = useTaskStudy();
    removePerson(2);
    addPerson();
    expect(study.value.people).toEqual([1, 3, 4, 5, 6]);
  });
});

describe('sample size', () => {
  beforeEach(() => open(SampleSize, '/hcd/sample-size'));
  const pick = async (label) => {
    [...el.querySelectorAll('.ui-radio')].find((node) => node.textContent.includes(label)).querySelector('input').click();
    await settle();
  };
  it('uses the blue hero', () => expect(el.querySelector('.hero-panel h1').textContent).toBe('Sample size'));
  it('answers for each choice, with that number marked on the chart', async () => {
    expect(el.textContent).toContain('5 people');
    await pick('1 in 10 people');
    expect(el.textContent).toContain('19 people');
    await pick('Measure how many succeed');
    expect(el.textContent).toContain('39 people');
    expect([...el.querySelectorAll('.bar-people-on')].map((node) => node.textContent)).toEqual(['39']);
    await pick('Close, within 10');
    expect([...el.querySelectorAll('.bar-people-on')].map((node) => node.textContent)).toEqual(['93']);
  });
  it('links to real pages', () => {
    const router = appRouter();
    const links = [...el.querySelectorAll('.page-body a[href^="/"]')].map((a) => a.getAttribute('href'));
    expect(links).toContain('/hcd/task-success');
    expect(links.filter((link) => brokenLinkReason(router, link))).toEqual([]);
  });
});

describe('task success and ease', () => {
  beforeEach(() => open(TaskSuccess, '/hcd/task-success'));

  it('uses the blue hero', () => expect(el.querySelector('.hero-panel h1').textContent).toBe('Task success and ease'));
  it('records answers, shows results, and still has them after a reload', async () => {
    await answer(1, 'did', 'Yes');
    await answer(1, 'how', '6');
    await answer(2, 'did', 'With help');
    page.unmount();
    await open(TaskSuccess, '/hcd/task-success');
    await press('See results');
    expect(document.activeElement.textContent).toBe('Start with “Task 1”');
    expect(el.textContent).toMatch(/1 of 2\s*finished on their own, 1 more with help/);
  });
  it('sorts the example worst first', async () => {
    await press('Load an example');
    await press('See results');
    expect([...el.querySelectorAll('h3')].map((node) => node.textContent)).toEqual(['Update your address', 'Find a past receipt', 'Renew a permit']);
  });
  it('asks before deleting answers', async () => {
    await answer(1, 'did', 'Yes');
    await press('Start over');
    expect(useConfirmRequest().value.title).toBe('Start a new study?');
    answerConfirm(false);
    await settle();
    expect(el.querySelectorAll('.ui-segment-on')).toHaveLength(1);
    await press('Start over');
    answerConfirm(true);
    await settle();
    expect(el.querySelectorAll('.ui-segment-on')).toHaveLength(0);
  });
  it('clears one person’s answers, and removes someone with none', async () => {
    await answer(1, 'did', 'No');
    await press('Clear person 1’s answers');
    expect(el.querySelectorAll('.ui-segment-on')).toHaveLength(0);
    await press('Remove person 1');
    expect(el.querySelector('tbody th').textContent).toBe('Person 2');
  });
  it('records the answer someone gives on the question screen, once they choose one', async () => {
    HTMLDialogElement.prototype.showModal ??= function showModal() { this.open = true; };
    HTMLDialogElement.prototype.close ??= function close() { this.open = false; };
    await press('Show the question to person 1');
    const dialog = el.querySelector('dialog');
    expect(dialog.textContent).toContain('How easy or difficult was it to complete this task?');
    await press('Done');
    expect(dialog.textContent).toContain('Choose a number first.');
    dialog.querySelectorAll('input')[2].click();
    await settle();
    await press('Done');
    expect(dialog.textContent).toContain('Thank you');
    await press('Back to recording');
    expect(el.querySelector('tbody tr .ui-segment-on').textContent.trim()).toBe('3');
    expect(button('Show the question to person 2')).toBeTruthy();
  });
});
