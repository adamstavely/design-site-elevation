/**
 * The plain-language checker's rules and reading level. Pure functions, no DOM.
 * To add a word, add a line to SWAPS. To add any other rule, add it to PHRASES.
 */

/** Where each rule is written down, so an issue can link to it */
export const RULE_PAGES = {
  voice: { title: 'Voice and tone', to: '/guidelines/voice-and-tone' },
  writing: { title: 'Writing and content', to: '/getting-started/foundations/writing-content' },
  microcopy: { title: 'Content and microcopy', to: '/guidelines/ai/content-microcopy' },
};

export const TARGET_GRADE = 8;
export const MAX_GRADE = 16;
export const MIN_WORDS = 30;
export const MAX_SENTENCE = 25;

/** The words we don't use, and the common word for each */
const SWAPS = {
  'in order to': 'to',
  utilize: 'use',
  utilise: 'use',
  utilization: 'use',
  obtain: 'get',
  additional: 'more',
  commence: 'start',
  terminate: 'end',
  'prior to': 'before',
  'subsequent to': 'after',
  'in the event that': 'if',
  'due to the fact that': 'because',
  'at this point in time': 'now',
  upon: 'on',
  personnel: 'staff',
  facilitate: 'help',
  endeavor: 'try',
  sufficient: 'enough',
  regarding: 'about',
  ascertain: 'find out',
};

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);

// Words that end in -ed but don't make a passive: "is indeed", "is need"
const NOT_PASSIVE = 'indeed|need|speed|seed|feed|exceed|proceed|succeed|hundred|sacred|naked';

/** `to` is what the fix changes it to; a rule without one needs a person to rewrite it */
const PHRASES = [
  ...Object.entries(SWAPS).map(([from, to]) => ({
    match: from,
    to,
    title: 'Choose the common word',
    why: `“${capitalize(to)}” means the same, and more people know it.`,
    page: 'voice',
  })),
  { match: "the user[’']s", to: 'your', title: 'Talk to the reader', why: 'Say “you” and “your”. The reader is the user.', page: 'writing' },
  { match: 'the user', title: 'Talk to the reader', why: 'Say “you”. You may need to change the verb too.', page: 'writing' },
  { match: 'log on|log in|login', to: 'sign in', title: 'Use our word for it', why: 'We say “sign in” everywhere, so people know it’s the same thing.', page: 'writing' },
  { match: 'click here', title: 'Say where the link goes', why: 'Screen readers can list links on their own. Name the page instead, like “read the password guide”.', page: 'writing' },
  { match: 'something went wrong|oops!?|an error occurred', title: 'Say what went wrong', why: 'Say what happened, what’s safe and what to do next.', page: 'microcopy' },
  { match: 'are you sure\\?', title: 'Say what will happen', why: 'Name the action, like “Send this to 14 people?”', page: 'microcopy' },
  { match: 'it is necessary', title: 'Say who does what', why: 'Start with the person: “You need to…”', page: 'writing' },
  {
    match: `(?:is|are|was|were|be|been|being) (?!(?:${NOT_PASSIVE})(?![a-z]))(?:[a-z]{3,}ed|given|sent|made|done|taken|shown|written|held|kept)`,
    title: 'Say who does what',
    why: 'This hides who does it. Name them first, like “We check your form”.',
    page: 'writing',
  },
].map((rule) => ({ ...rule, pattern: new RegExp(`(?<![A-Za-z])(?:${rule.match})(?![A-Za-z])`, 'gi') }));

// Short forms more people know than their full names
const KNOWN_SHORT_FORMS = new Set(['PDF', 'URL', 'FAQ', 'USA']);

// A sentence ends at . ! or ? before a space or the end, so "3.5" and "design.com" don't end one. A new line ends one too.
const SENTENCE = /(?:[^.!?\n]|[.!?](?=[^\s.!?]))+[.!?]*/g;
const WORD = /[A-Za-z0-9][A-Za-z0-9’'-]*/g;
const LETTER_WORD = /[A-Za-z][A-Za-z’'-]*/g;

const matches = (text, pattern) => [...text.matchAll(pattern)].map((found) => ({ start: found.index, end: found.index + found[0].length, text: found[0] }));

/**
 * Everything to change, in reading order. Each issue is { id, key, start, end,
 * quote, title, why, page, fix, long }: `key` is shared by every place with the
 * same problem and words, `id` is one place, and `fix` is the replacement text.
 */
export function findIssues(text) {
  const found = [];
  // The first rule to claim some words keeps them, so nothing is flagged twice
  const add = (range, rule) => {
    if (!found.some((other) => range.start < other.end && range.end > other.start)) found.push({ ...range, ...rule });
  };

  for (const { pattern, to, title, why, page } of PHRASES) {
    for (const range of matches(text, pattern)) {
      add(range, { title, why, page, fix: to && (/^[A-Z]/.test(range.text) ? capitalize(to) : to) });
    }
  }

  const seen = new Set();
  for (const range of matches(text, /\b[A-Z]{3,}\b/g)) {
    if (seen.has(range.text) || KNOWN_SHORT_FORMS.has(range.text)) continue;
    seen.add(range.text);
    // "request for proposal (RFP)" has already spelled it out
    if (text[range.start - 1] === '(') continue;
    add(range, { title: 'Spell out the short form', why: `Write it in full the first time, with “(${range.text})” after it.`, page: 'writing' });
  }

  for (const range of matches(text, /\p{Extended_Pictographic}/gu)) {
    add(range, { title: 'Check this emoji', why: 'Don’t let it carry the meaning. Screen readers say its name.', page: 'voice' });
  }

  // A long sentence can hold other issues, so it doesn't claim its words
  const long = matches(text, SENTENCE)
    .map((range) => ({ ...range, start: range.start + range.text.length - range.text.trimStart().length, words: (range.text.match(WORD) ?? []).length }))
    .filter(({ words }) => words > MAX_SENTENCE)
    .map(({ words, ...range }) => ({
      ...range,
      long: true,
      title: 'Split this sentence',
      why: `It’s ${words} words long. Aim for ${MAX_SENTENCE} or fewer, with one idea in each.`,
      page: 'writing',
    }));

  const count = {};
  return [...found, ...long]
    .sort((a, b) => a.start - b.start || b.end - a.end)
    .map(({ text: _, ...issue }) => {
      const quote = text.slice(issue.start, issue.end);
      const key = `${issue.title}|${quote}`;
      count[key] = (count[key] ?? 0) + 1;
      return { ...issue, quote, key, id: `${key}|${count[key]}` };
    });
}

/** The text with one issue's fix made */
export const applyFix = (text, { start, end, fix }) => text.slice(0, start) + fix + text.slice(end);

/** The text cut wherever an issue starts or ends, for drawing the marks: { text, issues } */
export function markedParts(text, issues) {
  const cuts = [...new Set([0, text.length, ...issues.flatMap(({ start, end }) => [start, end])])].sort((a, b) => a - b);
  return cuts.slice(0, -1).map((start, index) => {
    const end = cuts[index + 1];
    return { start, text: text.slice(start, end), issues: issues.filter((issue) => issue.start <= start && issue.end >= end) };
  });
}

/** An estimate: groups of vowels, without a silent ending */
function syllables(word) {
  const letters = word.toLowerCase().replace(/[^a-z]/g, '');
  if (letters.length <= 3) return 1;
  const groups = letters.replace(/(?:[^laeiouy]es|[^td]ed|[^laeiouy]e)$/, '').replace(/^y/, '').match(/[aeiouy]{1,2}/g);
  return groups ? groups.length : 1;
}

/** { words, grade, sentenceLength }: the Flesch-Kincaid grade, or null with too few words to score fairly */
export function readingLevel(text) {
  const words = text.match(LETTER_WORD) ?? [];
  if (words.length < MIN_WORDS) return { words: words.length, grade: null, sentenceLength: null };
  const sentences = (text.match(SENTENCE) ?? []).filter((sentence) => /[A-Za-z]/.test(sentence)).length;
  const perSentence = words.length / sentences;
  const perWord = words.reduce((total, word) => total + syllables(word), 0) / words.length;
  const grade = Math.round(0.39 * perSentence + 11.8 * perWord - 15.59);
  return { words: words.length, grade: Math.max(1, Math.min(MAX_GRADE, grade)), sentenceLength: Math.round(perSentence) };
}

export const EXAMPLE_TEXT = `Notice of credential expiry

The user’s password will be deactivated upon expiry of the current period. In order to utilize the portal after Friday, it is necessary for all personnel to log on, submit the RFP forms and obtain additional approval from the office that manages their account.

For more information, click here.`;
