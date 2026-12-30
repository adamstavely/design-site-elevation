/**
 * The pages most like an address that doesn't exist, for the "page not found"
 * pages of the app and the guidelines site. Compares words, not letters across
 * the whole address, so "/tools/colour-contrast" finds "/tools/color-contrast".
 */

/** Words that appear in too many addresses to say anything */
const COMMON = new Set(['page', 'pages', 'index', 'html', 'the', 'and', 'for', 'of', 'to', 'a', 'an', 'in']);

const wordsIn = (text) =>
  text
    .toLowerCase()
    .replace(/\.(html?|md)$/, '')
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word && !COMMON.has(word));

/** How many letters to add, remove, change or swap to turn one word into the other */
const editDistance = (a, b) => {
  const rows = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j += 1) rows[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const change = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + change);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
    }
  }
  return rows[a.length][b.length];
};

/** 1 for the same word, less for a near miss, 0 for a different one */
const likeness = (a, b) => {
  if (a === b) return 1;
  if (Math.min(a.length, b.length) < 4) return 0;
  const score = 1 - editDistance(a, b) / Math.max(a.length, b.length);
  return score >= 0.7 ? score : 0;
};

const best = (word, words) => words.reduce((top, other) => Math.max(top, likeness(word, other)), 0);
const average = (numbers) => numbers.reduce((sum, n) => sum + n, 0) / (numbers.length || 1);

/**
 * @param {string} address The path that wasn't found
 * @param {{ path: string, title: string }[]} pages Every page that could be meant
 * @param {number} [limit]
 * @returns The closest pages, best first. Empty when nothing is close: a wrong guess is worse than none.
 */
export function closestPages(address, pages, limit = 3) {
  const parts = address.split(/[?#]/)[0].split('/').filter(Boolean);
  const name = wordsIn(parts.pop() ?? '');
  const section = wordsIn(parts.join(' '));
  if (!name.length) return [];

  return pages
    .map((page) => {
      const pageParts = page.path.split('/').filter(Boolean);
      const pageName = [...new Set([...wordsIn(pageParts.pop() ?? ''), ...wordsIn(page.title)])];
      const named = average(name.map((word) => best(word, pageName)));
      const extra = average(pageName.map((word) => 1 - best(word, name)));
      const placed = section.length ? average(section.map((word) => best(word, wordsIn(pageParts.join(' '))))) : 0;
      return { page, named, score: named + placed * 0.3 - extra * 0.2 };
    })
    .filter(({ named }) => named >= 0.4)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ page }) => page);
}
