/** The sums behind the sample size and task success pages. Pure functions, no DOM. */

/** 1.96 squared, for 95% confidence */
const Z2 = 3.8416;
/** How sure to be of seeing a problem at least once */
const CHANCE = 0.85;

/** MeasuringU's averages across past studies */
export const TYPICAL = { finished: 0.78, ease: 5.5 };

/** The chance that at least one of `people` meets a problem that affects this `share` of everyone */
export const chanceOfSeeing = (share, people) => 1 - (1 - share) ** people;

/** People needed for an 85% chance of seeing that problem */
export const peopleToFind = (share) => Math.ceil(Math.log(1 - CHANCE) / Math.log(1 - share));

/** How far a success rate could be from the real one, at its widest (half succeed): 0.15 is 15 points */
export const marginOfError = (people) => Math.sqrt(Z2 / 4 / (people + Z2));

/** People needed to be within that margin */
export const peopleToMeasure = (margin) => Math.ceil(Z2 / 4 / margin ** 2 - Z2);

/** The 95% range for a success rate (adjusted Wald), which holds up with few people: { low, high } */
export function likelyRange(finished, people) {
  const middle = (finished + Z2 / 2) / (people + Z2);
  const reach = Math.sqrt((Z2 * middle * (1 - middle)) / (people + Z2));
  return { low: Math.max(0, middle - reach), high: Math.min(1, middle + reach) };
}

/** That range in words, out of 10 people: "1 to 6 in 10" */
export function rangeInWords({ low, high }) {
  const from = Math.round(low * 10);
  const to = Math.round(high * 10);
  if (from === to) return `about ${from} in 10`;
  if (to === 10) return `at least ${from} in 10`;
  if (from === 0) return `at most ${to} in 10`;
  return `${from} to ${to} in 10`;
}

const mean = (values) => values.reduce((total, value) => total + value, 0) / values.length;

/** One task's results from its answers, [{ done: 'yes' | 'help' | 'no' | null, ease: 1–7 | null }] */
export function summarizeTask(name, answers) {
  const people = answers.filter(({ done }) => done).length;
  const finished = answers.filter(({ done }) => done === 'yes').length;
  const helped = answers.filter(({ done }) => done === 'help').length;
  const ratings = answers.map(({ ease }) => ease).filter(Boolean);
  return { name, people, finished, helped, range: people ? likelyRange(finished, people) : null, ratings, ease: ratings.length ? mean(ratings) : null };
}

/** Tasks someone has tried, the one to fix first at the top: fewest finished, then hardest */
export const worstFirst = (tasks) =>
  tasks.filter(({ people }) => people).sort((a, b) => a.finished / a.people - b.finished / b.people || (a.ease ?? 8) - (b.ease ?? 8));

/** How an ease score compares with most tasks */
export function easeInWords(ease) {
  if (ease === null) return 'No ratings yet.';
  if (ease < 5) return 'Harder than most tasks. Typical is about 5.5.';
  if (ease > 5.8) return 'Easier than most tasks. Typical is about 5.5.';
  return 'About typical. Most tasks score about 5.5.';
}
