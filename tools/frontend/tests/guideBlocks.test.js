// @vitest-environment node
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createMarkdownRenderer } from 'vitepress';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { designBlocks } from '../docs/.vitepress/design-blocks/plugin.js';
import { pagesFrom } from '../docs/.vitepress/design-blocks/pages.js';
import { contrast, toRgba } from '../docs/.vitepress/design-blocks/color.js';
import { ICONS } from '../src/components/ui/icons.js';

// The Markdown blocks behind the guideline pages (docs/README.md)
const docs = path.resolve('docs');
const TOP = ['index', 'voice-and-tone', 'colors', 'typography', 'spacing', 'shadows', 'accessibility', 'tui-guidance'];
const GUIDES = ['color-contrast', 'content-organization-navigation', 'css-grid-layout', 'flashing', 'focus', 'iconography', 'information-architecture',
  'keyboard-gestures', 'metadata-seo', 'multimedia-animation', 'text-graphics', 'time', 'privacy', 'markings', 'cognitive-accessibility', 'email', 'print', 'performance'];
const AI = ['designing-for-generative-ai', 'designing-for-agentic-experiences', 'designing-for-mcp-ui', 'human-machine-teaming', 'agent-roles-mental-models', 'identity-persona',
  'content-microcopy', 'memory-personalization', 'feedback-observability', 'safe-exploration', 'fallback-error-states', 'ai-safety-quality'];
const PATTERNS = ['layout', 'navigation', 'data-display', 'forms', 'feedback', 'notifications', 'empty-loading-states', 'error-handling', 'new-features-experiences', 'agent-oriented-onboarding', 'ai-thinking-states', 'ai-disengagement-timeout-error', 'multi-agent-orchestration', 'search-filtering', 'file-upload', 'delete-undo'];
const TOOLS = ['jaws-commands', 'penpot-for-beginners', 'units-of-measure'].map((name) => `tools/references/${name}`);
const DATA_VIZ = ['charts', 'types-of-dashboards', 'dashboard-patterns', 'dashboard-design', 'dashboard-tradeoffs'].map((name) => `data-viz/${name}`);
const PAGES = [...TOOLS, ...DATA_VIZ, ...TOP, ...GUIDES.map((name) => `guidelines/${name}`), ...AI.map((name) => `ai/${name}`), ...PATTERNS.map((name) => `patterns/${name}`)];
const HCD = ['principles', 'process', 'research', 'research-methods', 'recruiting-users', 'conducting-interviews', 'research-reports', 'measuring-success'];
// Every page of guidance says how to make it work for everyone, except the overview and the pages that are all about that
const ALL_ABOUT_IT = ['index', 'accessibility', 'guidelines/color-contrast', 'guidelines/flashing', 'guidelines/focus', 'guidelines/keyboard-gestures'];
const GUIDANCE = [...PAGES, ...HCD.map((name) => `hcd/${name}`)].filter((name) => !ALL_ABOUT_IT.includes(name));
const onWarning = vi.fn();
let md;

beforeAll(async () => {
  md = await createMarkdownRenderer(docs, { config: (m) => m.use(designBlocks, { base: '/guidelines/', appUrl: 'http://app.test/', resolvePage: pagesFrom(docs, { base: '/guidelines/' }), onWarning }) }, '/guidelines/');
});
const render = (src) => {
  const env = { path: path.join(docs, 'test.md'), relativePath: 'test.md', cleanUrls: false };
  return { html: md.render(src, env), env };
};

describe.each(PAGES)('%s', (name) => {
  const src = readFileSync(path.join(docs, `${name}.md`), 'utf8');
  it('has a hero and related pages for the side nav, and leaves no block unrendered', () => {
    onWarning.mockClear();
    const { html, env } = render(src);
    expect(env.frontmatter.hero).toMatchObject({ title: expect.any(String), description: expect.any(String), spot: expect.any(String) });
    expect(env.frontmatter.related.length).toBeGreaterThan(2);
    expect(html).not.toMatch(/^:::/m);
    expect(html).not.toContain('app:/');
    expect(onWarning).not.toHaveBeenCalled();
  });
  it('names only icons the app has', () => {
    const { html } = render(src);
    for (const [, icon] of html.matchAll(/<AppIcon name="([^"]+)"/g)) expect(ICONS, icon).toHaveProperty(icon);
  });
  it('is Markdown, with no HTML styles or classes of its own', () => {
    const prose = src.replace(/^```[\s\S]*?^```/gm, '').replace(/`[^`\n]*`/g, '');
    expect(prose).not.toMatch(/\sstyle=|\sclass=|<div|<span|<script/);
  });
});

describe.each(GUIDANCE)('%s', (name) => {
  const src = readFileSync(path.join(docs, `${name}.md`), 'utf8');
  it('has one "Make it work for everyone" section, near the end, with three to five things to do', () => {
    const titles = [...src.matchAll(/^## (.+)$/gm)].map(([, title]) => title);
    const after = titles.slice(titles.indexOf('Make it work for everyone') + 1);
    expect(titles.filter((title) => title === 'Make it work for everyone')).toHaveLength(1);
    expect(after.every((title) => /^(Before you|Take it with you|Check your project|Sources)/.test(title)), after.join(', ')).toBe(true);
    const blocks = [...src.matchAll(/^## Make it work for everyone\n\n(?:[^#:\n].*\n\n)?::: everyone\n((?:- \{[\w-]+\} .+ \| .+\n)+):::$/gm)];
    expect(blocks).toHaveLength(1);
    expect(blocks[0][1].trim().split('\n').length).toBeGreaterThanOrEqual(3);
    expect(blocks[0][1].trim().split('\n').length).toBeLessThanOrEqual(5);
    expect(render(src).html).toContain('aria-label="Make it work for everyone"');
  });
});

// Pages about something you can draw and point at name its parts, always as "Anatomy of" a numbered picture
const ANATOMY = [...TOOLS, 'colors', 'spacing', 'typography', 'tui-guidance',
  ...['content-organization-navigation', 'css-grid-layout', 'focus', 'iconography', 'metadata-seo', 'multimedia-animation', 'time', 'privacy', 'markings', 'cognitive-accessibility', 'email', 'print', 'performance'].map((name) => `guidelines/${name}`),
  ...AI.filter((name) => name !== 'human-machine-teaming').map((name) => `ai/${name}`),
  ...PATTERNS.map((name) => `patterns/${name}`),
  ...['process', 'research', 'recruiting-users', 'conducting-interviews', 'research-reports', 'measuring-success'].map((name) => `hcd/${name}`)];

describe.each(ANATOMY)('%s', (name) => {
  it('has an "Anatomy of" section, with a picture and its parts', () => {
    const src = readFileSync(path.join(docs, `${name}.md`), 'utf8');
    const sections = src.split(/^(?=## )/m).filter((section) => section.startsWith('## Anatomy of '));
    expect(sections.length).toBeGreaterThan(0);
    sections.forEach((section) => expect(section).toMatch(/^::: annotated .+\n(?:<[A-Z]|```terminal)[\s\S]*?\n\n(?:(?:\d+\.|- \d+px:) .+\n){2,}/m));
  });
});

describe('marking colors', () => {
  const css = readFileSync(path.resolve('docs/.vitepress/theme/design-blocks/guide-blocks.css'), 'utf8');
  it('says each marking in words, with a color and enough contrast', () => {
    const { html } = render('```markings Colors\nsecret | SECRET | Red | The middle level\n```');
    expect(html).toContain('<p class="md-marking md-marking--secret">SECRET</p>');
    expect(html).toContain('<strong>Red</strong>');
    for (const name of ['unclassified', 'cui', 'confidential', 'secret', 'top-secret', 'sci']) {
      const back = css.match(new RegExp(`--md-mark-${name}: (#[0-9a-f]{6});`))[1];
      const words = ['top-secret', 'sci'].includes(name) ? '#000000' : '#ffffff';
      expect(contrast(toRgba(words), toRgba(back)), name).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe('tabs', () => {
  it('can start on a tab other than the first, and put a check before each list item', () => {
    const { html } = render('::: tabs checks Kinds\n### One\n<ExampleCard title="A" />\n\n**One**\n\n- First\n\nAfter\n\n### Two | open\nText\n:::');
    expect(html.match(/aria-selected="true"/g)).toHaveLength(1);
    expect(html).toMatch(/-t1"[^>]* aria-selected="true" tabindex="0"><span>Two</);
    expect(html).toMatch(/-p0"[^>]* hidden/);
    expect(html).toContain('md-checks__yes');
    expect(html).toContain('<p>After</p>');
  });
});

describe('contrast blocks', () => {
  it('offers a menu of colors, or a field to type in', () => {
    const menu = render('```tool contrast-checker\ntext: accent-text, app-link\nbackground: accent-subtle, app-action\n```').html;
    expect(menu.match(/<select/g)).toHaveLength(2);
    expect(menu).not.toContain('Type a token name');
    const typed = render('```tool contrast-checker\ntext: accent-text\n```').html;
    expect(typed.match(/<input/g)).toHaveLength(2);
    expect(typed).toContain('Type a token name');
  });
  it('is a real table, with a header for every row and column', () => {
    const { html } = render('```contrast-pairs Pairs\nOn | White surface-raised | Accent tint accent-subtle\nLink | app-link\n```');
    expect(html.match(/<th scope="col">/g)).toHaveLength(2);
    expect(html).toContain('<th scope="col">Accent tint</th>');
    expect(html).toContain('<th scope="row">Link</th>');
    expect(html).toContain('data-md-pair="var(--app-link)" data-against="var(--tc-accent-subtle)"');
  });
  it('can show questions without the title bar, with the first one open', () => {
    const { html } = render('::: faq plain Questions\n### One?\nYes.\n\n### Two?\nNo.\n:::');
    expect(html.match(/<details[^>]* open/g)).toHaveLength(1);
    expect(html).not.toMatch(/data-expand|data-vote/);
  });
});

describe('steps', () => {
  it('number themselves when they have no icons, and can mark one', () => {
    const pins = render('::: flow When\n1. Right away | Nothing\n2. *After ten* | How far\n:::').html;
    expect(pins).toContain('md-flow--pins');
    expect(pins.match(/md-pin/g)).toHaveLength(2);
    expect(pins).toContain('<li class="md-flow__star">');
    expect(render('::: flow When\n1. {user} Asks | First\n:::').html).not.toContain('md-flow--pins');
  });
});

describe('wording and times', () => {
  it('adds a Why column only when a line has a reason', () => {
    const three = render('::: swaps words\n- Invalid date | It doesn’t help | Pick a date after today\n- Error 500 | Having trouble\n:::').html;
    expect(three.match(/<th scope="col">/g)).toHaveLength(3);
    expect(three.match(/<td>/g)).toHaveLength(6);
    expect(three).toContain('<td>It doesn’t help</td>');
    expect(render('::: swaps words\n- Error 500 | Having trouble\n:::').html).not.toContain('Why');
  });
  it('can tell a story by times that are words', () => {
    const { html } = render('::: story when The clock\n### They leave | Keep it\nOr wait.\n:::');
    expect(html).toContain('md-story--when" aria-label="The clock"');
    expect(html).toContain('<p class="md-story__time">They leave</p>');
  });
});

describe('related', () => {
  it('fills the side nav and keeps cards for narrow screens', () => {
    const { html, env } = render('::: related aside\n- /colors\n- [Tokens](app:/tokens): All of them.\n:::');
    expect(env.frontmatter.related).toEqual([
      { title: 'Colors', href: '/guidelines/colors.html', app: false },
      { title: 'Tokens', href: 'http://app.test/tokens', app: true },
    ]);
    expect(html).toContain('md-related-end');
    expect(html).toContain('href="http://app.test/tokens" target="_self"');
  });
  it('stays a row of cards without "aside"', () => {
    const { html, env } = render('::: related\n- /colors\n:::');
    expect(env.frontmatter?.related).toBeUndefined();
    expect(html).not.toContain('md-related-end');
  });
});

describe('annotated', () => {
  it('numbers the notes, and shows a token in both themes', () => {
    const { html } = render('::: annotated A screen\n```terminal Demo\nready {#1}\n```\n\n1. Action {app-action}: The *main* button\n:::');
    expect(html).toContain('aria-label="A screen"');
    expect(html.match(/class="md-pin"/g)).toHaveLength(2);
    expect(html).toContain('data-md-color="var(--app-action)"');
    expect(html).toContain('<em>main</em>');
  });
  it('shows sizes as bars', () => {
    const { html } = render('::: annotated\nPicture\n\n- 8px: Between buttons\n:::');
    expect(html).toContain('<rect width="8"');
    expect(html).not.toContain('md-pin');
  });
});

describe('tabs', () => {
  it('links tabs to panels, with only the first shown', () => {
    const { html } = render('::: tabs Parts\n### One {eye}\nA\n\n### Two\nB\n:::');
    const ids = [...html.matchAll(/aria-controls="([^"]+)"/g)].map((m) => m[1]);
    expect(ids).toHaveLength(2);
    ids.forEach((id) => expect(html).toContain(`role="tabpanel" id="${id}"`));
    expect(html.match(/role="tabpanel"[^>]* hidden/g)).toHaveLength(1);
  });
  it('gives tones a word as well as a bar', () => {
    const { html } = render('::: tone-picker\n### Bad news\nBe kind.\n> We’re sorry.\n- Upfront: 75\n- Warm: 40\n- Bold: 15\n- Where it appears: Email, Chat\n:::');
    expect([...html.matchAll(/<span>(Strong|Moderate|Light)<\/span>/g)].map((m) => m[1])).toEqual(['Strong', 'Moderate', 'Light']);
    expect(html).toContain('<li>Chat</li>');
  });
});

describe('terminal', () => {
  it('escapes output and colors only known marks', () => {
    const { html } = render('```terminal\n{ok|done} <b> {nope|x}\n```');
    expect(html).toContain('<span class="md-term-ok">done</span> &lt;b&gt; {nope|x}');
  });
});

describe('cards', () => {
  it('shows a picture, a label and a result in words', () => {
    const { html } = render('::: cards 2\n### A logo | Picture\n<GraphicKind kind="logo" />\n\nExempt.\n\n### On a photo | fail\nHard to read.\n:::');
    expect(html).toContain('<GraphicKind kind="logo" />');
    expect(html).toContain('md-badge--neutral">Picture</span>');
    expect(html).toContain('md-verdict');
    expect(html).toContain('Fail');
  });
});

describe('rows and steps', () => {
  it('keeps a numbered list, with answers only where there are some', () => {
    const { html } = render('::: rows Safe?\n1. Does it flash? | Look. | Yes: go to 2 | No: it’s safe\n2. Slow it | Then check.\n:::');
    expect(html).toMatch(/<ol[^>]*md-rows/);
    expect(html.match(/<li/g)).toHaveLength(2);
    expect(html.match(/md-rows__answers/g)).toHaveLength(1);
  });
  it('names keys as keys', () => {
    const { html } = render('::: key-steps By keyboard\n1. Tab | Jump | Skip to content\n:::');
    expect(html).toMatch(/<kbd[^>]*>Tab<\/kbd>/);
  });
});

describe('comparisons', () => {
  it('says in words which way is old and which is better', () => {
    const { html } = render('::: swaps\n- {bell} Blinking | A color\n:::');
    expect(html).toContain('Instead of: ');
    expect(html).toContain('Use: ');
  });
  it('labels each group and its result', () => {
    const { html } = render('::: groups By task | pass Easy to find\n- Visit: Badge, Room\n:::');
    expect(html).toContain('Easy to find');
    expect(html).toContain('Badge');
    expect(html).toContain('Room');
  });
  it('puts two versions side by side', () => {
    const { html } = render('::: compare\n### One | fail\n<OpenHouse />\n\n- {search-x} Not found\n\n### Two | pass\n<OpenHouse />\n\n- {search} Found\n:::');
    expect(html.match(/<OpenHouse \/>/g)).toHaveLength(2);
    expect(html).toContain('Not found');
  });
});

describe('try', () => {
  it('opens the tool from a real link', () => {
    const { html } = render('::: try [Check a video](app:/tools/photosensitivity) {scan-search}\n<VideoCheck />\n:::');
    expect(html).toMatch(/<a[^>]*href="http:\/\/app\.test\/tools\/photosensitivity"/);
    expect(html).toContain('<VideoCheck />');
  });
});

describe('icons and keys', () => {
  it('gives every icon a word', () => {
    const { html } = render('```icon-set\nDo | plus Add, pencil Edit\n```');
    expect(html).toContain('Add');
    expect(html).toContain('Edit');
  });
  it('works inside a table and leaves code alone', () => {
    const { html } = render('| Move |\n| --- |\n| :key[Tab] :check[Yes] |\n\n`:key[Tab]`');
    expect(html.match(/<kbd/g)).toHaveLength(1);
    expect(html).toContain('md-verdict');
    expect(html).toContain(':key[Tab]</code>');
  });
});

describe('AI page blocks', () => {
  it('puts a colored badge after a title, with its icon first', () => {
    const { html } = render('::: cards 2 heads\n### Just do it {search} | success: Nothing changes\n**Looking** Search files\n:::');
    expect(html).toContain('<h3>Just do it</h3><span class="md-badge md-badge--success">Nothing changes</span>');
    expect(html).toContain('name="search"');
  });
  it('numbers cards in an ordered list, unless they have icons', () => {
    expect(render('::: cards 2 beside\n### Ask\nNow\n\n### Use\nLater\n:::').html).toMatch(/<ol[^>]*md-cards--beside[\s\S]*md-pin[^>]*>2</);
    expect(render('::: cards 2 beside\n### Failed {ban}\nNow\n:::').html).toMatch(/<ul[^>]*md-cards--beside/);
  });
  it('makes a title a badge', () => {
    expect(render('::: cards 3 badges\n### Never keep {x} | danger\n- Card numbers\n:::').html).toMatch(/<h3><span class="md-badge md-badge--danger">.*Never keep<\/span><\/h3>/);
  });
  it('starts bulleted rows with an icon', () => {
    const { html } = render('::: rows Nets\n- {eye} Preview | See it first | Big changes\n:::');
    expect(html).toMatch(/<ul[^>]*md-rows--icons[^>]*aria-label="Nets"/);
    expect(html).toContain('<p class="md-rows__use">Big changes</p>');
  });
  it('lists wording under named columns', () => {
    const { html } = render('::: swaps words\n- Thinking… | Reading 3 reports\n:::');
    expect(html).toContain('<th scope="col">Instead of</th><th scope="col">Write</th>');
    expect(html).toContain('Reading 3 reports');
  });
  it('pairs names with meanings, and beliefs with the truth', () => {
    expect(render('::: facts\n- Name | Travel helper\n:::').html).toContain('<dt>Name</dt><dd>Travel helper</dd>');
    const { html } = render('::: beliefs\n- It looked it up | It guessed | Show a source\n:::');
    for (const words of ['“It looked it up”', 'It guessed', 'Close the gap:', 'Show a source']) expect(html).toContain(words);
  });
  it('orders steps, but not parts', () => {
    expect(render('::: flow Loop\n1. {inbox} Sorted | By problem\n:::').html).toMatch(/<ol[^>]*md-flow/);
    const { html } = render('::: flow\n- {user} A person | Asks\n- {server} A tool | Acts\n:::');
    expect(html).toMatch(/<ul[^>]*md-flow--parts/);
    expect(html.match(/arrow-left-right/g)).toHaveLength(1);
  });
  it('keeps depths in order, with who each is for', () => {
    const { html } = render('::: depths\n### A glance | Always there | Everyone\n<ExampleCard text="Hi" />\n\nOne line\n:::');
    expect(html).toContain('For: </span>Everyone');
    expect(html).toContain('<ExampleCard text="Hi" />');
  });
  it('explains each part of a message', () => {
    const { html } = render('::: message\n- danger | It broke. | What happened | No blame\n:::');
    expect(html).toContain('md-message__part--danger">It broke.</span>');
    expect(html).toContain('1. What happened');
  });
  it('makes a real table of who does what, and says when a cell is empty', () => {
    const { html } = render('```lanes A permit\n| Arrives | Decide\nPerson {user} | | **Says yes**\nAI {sparkles} | Reads it | \n```');
    expect(html.match(/<th scope="col">/g)).toHaveLength(2);
    expect(html.match(/<th scope="row">/g)).toHaveLength(2);
    expect(html.match(/Nothing<\/span>/g)).toHaveLength(2);
    expect(html).toContain('md-lanes__row--ai');
  });
  it('follows one thing through its steps, each with its picture', () => {
    const { html } = render('::: story A person\n### Ask\n<ExampleCard text="Hi" />\n\nIn two places\n\n### Choose\n<ExampleCard text="8" />\n\nPick a mix\n:::');
    expect(html).toMatch(/<ol[^>]*md-story[^>]*aria-label="A person"/);
    expect(html.match(/<h3>/g)).toHaveLength(2);
    expect(html).toContain('<ExampleCard text="8" />');
  });
  it('names both sides of a pair', () => {
    const { html } = render('::: pairs First | Then\n- Analytics | A test\n:::');
    expect(html).toContain('<span>First</span><strong>Analytics</strong>');
    expect(html).toContain('<span>Then</span><strong>A test</strong>');
  });
  it('lists phrases, and renames the better wording', () => {
    expect(render('::: phrases Say\n- “Tell me more.”\n:::').html).toMatch(/<ul[^>]*md-phrases[^>]*aria-label="Say"><li>“Tell me more.”/);
    expect(render('::: swaps words Ask\n- Would you? | Tell me\n:::').html).toContain('<th scope="col">Ask</th>');
  });
  it('points to a starred lane, without step numbers', () => {
    const { html } = render('```lanes Two weeks\n| Day 1\n*Research* {search} | Plan\nThe team {users} | Agree\n```');
    expect(html).toContain('md-lanes--starred');
    expect(html).toContain('<span>Research</span>');
    expect(html).not.toContain('md-pin');
  });
  it('compares two plain lists', () => {
    const { html } = render('::: compare lists\n### Good for | pass\n- Why\n\n### Not good for | fail\n- How many\n:::');
    expect(html).toContain('md-compare--lists');
    expect(html).toContain('<li><span>Why</span></li>');
  });
  it('puts short points in a box', () => {
    expect(render('::: points\n- One\n- Two\n:::').html).toMatch(/<ul class="md-block md-points"><li>One<\/li><li>Two<\/li><\/ul>/);
  });
  it('puts a picture beside when to use it, and when not to', () => {
    const { html } = render('::: beside\n<MenuKind kind="top" />\n\n**Use it when**\n\n- There’s room\n- {x} Not on phones\n:::');
    expect(html).toMatch(/md-beside"><MenuKind kind="top" \/><div class="md-beside__text"><p><strong>Use it when/);
    expect(html).toContain('md-checks__yes');
    expect(html).toMatch(/md-checks__no">.*No: <\/span>Not on phones/);
  });
  it('shows a time in place of a step’s number', () => {
    const { html } = render('::: story Waiting\n### 10s | They drift off\n<ExampleCard text="Hi" />\n\nSay how long\n:::');
    expect(html).toContain('<p class="md-story__time">10s</p>');
    expect(html).toContain('<h3>They drift off</h3>');
    expect(html).not.toContain('md-pin');
  });
  it('checks the items in a card, and lets the last card fill the row', () => {
    const { html } = render('::: cards 2 heads checks wide\n### One page {file-text}\n- About one thing\n:::');
    expect(html).toContain('md-cards--wide');
    expect(html).toMatch(/md-checks__yes">.*About one thing/);
  });
  it('colors a badge by its tone', () => {
    expect(render(':badge[danger: Can’t be]').html).toContain('<span class="md-badge md-badge--danger">Can’t be</span>');
  });
  it('draws whole names as one key, and small words between keys as text', () => {
    expect(render(':key[Caps Lock Space then H]').html.match(/<kbd[^>]*>.*?<\/kbd>|md-keyword">\w+/g)).toEqual(['<kbd class="md-kbd">Caps Lock</kbd>', '<kbd class="md-kbd">Space</kbd>', 'md-keyword">then', '<kbd class="md-kbd">H</kbd>']);
    expect(render(':key[Num Pad +]').html).toContain('>Num Pad +</kbd>');
  });
  it('lists commands to search, with the keys for each layout', () => {
    const { html } = render('::: commands Find a command | Desktop | Laptop\n### Read\n- Read the title | Insert T | Caps Lock T\n- Stop | Ctrl\n:::');
    expect(html).toContain('<section class="md-commands__group" aria-label="Read"><h3>Read</h3>');
    expect(html).toMatch(/data-layout="0"><kbd class="md-kbd">Insert<\/kbd> <kbd class="md-kbd">T<\/kbd><\/span><span class="md-commands__keys" data-layout="1" hidden><kbd class="md-kbd">Caps Lock/);
    // No second set of keys: both layouts use the same ones
    expect(html.match(/>Ctrl<\/kbd>/g)).toHaveLength(2);
    expect(render('::: commands Find a command\n### Read\n- Stop | Ctrl\n:::').html).not.toContain('<fieldset>');
  });
  it('puts a line across the bottom of a card, and a story’s pictures on the grid', () => {
    expect(render('::: cards 2 beside\n### Reading {book-open}\nLetters move you\n\n---\n:key[H] → The next heading\n:::').html).toMatch(/<p>Letters move you<\/p>\s*<\/div><p class="md-card__foot"><kbd class="md-kbd">H<\/kbd> <AppIcon name="arrow-right"/);
    expect(render('::: story grid Make a card\n### Draw\n<A />\n\nPress B\n:::').html).toContain('md-story md-story--grid" aria-label="Make a card"');
  });
});

describe('questions, ticks and callout icons', () => {
  it('numbers each question, with what to do for each answer beside it', () => {
    const { html } = render('::: questions\n1. Do we need it? | Yes: go on | No: don’t ask\n2. Do we have it? | Yes: show it | No: go on\n:::');
    expect(html).toMatch(/<ol[^>]*md-rows--questions/);
    expect(html.match(/<li/g)).toHaveLength(2);
    expect(html).toContain('No: don’t ask');
    expect(html).not.toContain('|');
  });
  it('shows ticks and crosses in cards, never their code', () => {
    const { html } = render('::: cards 2 heads checks\n### Ask for it when\n- The law needs it\n\n### Don’t, when\n- {x} You already have it\n:::');
    expect(html).toContain('md-checks');
    expect(html).not.toContain('{x}');
  });
  it('takes an icon on a callout', () => {
    const { html } = render('::: info {life-buoy} Not everyone can upload\nSay how to mail it.\n:::');
    expect(html).toContain('Not everyone can upload');
    expect(html).not.toContain('{life-buoy}');
  });
});
