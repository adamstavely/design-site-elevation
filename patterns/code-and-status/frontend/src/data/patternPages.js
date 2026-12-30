// What each code pattern's page (/patterns/<slug>) says around its code: pictures,
// notes, sources and checks. The code itself is in patternSnippets.js, and the
// pages are drawn by PatternCodeSnippet.vue. Keep the words and the code in step.
//
// In a line of text, `code` goes in backticks and [key] cites a source from SOURCES.
// Pictures are lists of parts: see components/patterns/PatternPart.vue.
import { SOURCES as SITE_SOURCES } from './sources.js';

const checked = '2026-12-30';
const source = (title, publisher, url) => ({ title, publisher, url, use: 'Referenced', checked });
const wcag = (name, path) => source(`Understanding Success Criterion ${name}`, 'W3C Web Accessibility Initiative', `https://www.w3.org/WAI/WCAG22/Understanding/${path}.html`);
const wai = (title, path) => source(title, 'W3C Web Accessibility Initiative', `https://www.w3.org/WAI/${path}/`);
const nng = (title, path) => source(title, 'Nielsen Norman Group', `https://www.nngroup.com/articles/${path}/`);

const { placeholders, reflow, statusMessages, timing, useOfColor } = SITE_SOURCES;
const SOURCES = {
  placeholders,
  reflow,
  statusMessages,
  timing,
  useOfColor,
  labels: wcag('3.3.2: Labels or Instructions', 'labels-or-instructions'),
  suggestion: wcag('3.3.3: Error Suggestion', 'error-suggestion'),
  inputPurpose: wcag('1.3.5: Identify Input Purpose', 'identify-input-purpose'),
  signIn: wcag('3.3.8: Accessible Authentication (Minimum)', 'accessible-authentication-minimum'),
  formErrors: wai('User Notification', 'tutorials/forms/notifications'),
  captions: wai('Caption & Summary', 'tutorials/tables/caption-summary'),
  menuStructure: wai('Menu Structure', 'tutorials/menus/structure'),
  dialogs: wai('Dialog (Modal) Pattern', 'ARIA/apg/patterns/dialog-modal'),
  sortable: wai('Sortable Table Example', 'ARIA/apg/patterns/table/examples/sortable-table'),
  openingMenus: wai('Example Disclosure Navigation Menu', 'ARIA/apg/patterns/disclosure/examples/disclosure-navigation'),
  showModal: source('HTMLDialogElement: showModal() method', 'MDN Web Docs', 'https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement/showModal'),
  signInErrors: source('Authentication Cheat Sheet', 'OWASP', 'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html'),
  confirmations: nng('Confirmation Dialogs Can Prevent User Errors — If Not Overused', 'confirmation-dialog'),
  tableTasks: nng('Data Tables: Four Major User Tasks', 'data-tables'),
  hiddenMenus: nng('Hamburger Menus and Hidden Navigation Hurt UX Metrics', 'hamburger-menus'),
};

/* Form validation */
const EMAIL_HELP = 'Enter an email address, like name@example.com';
const submit = { kind: 'buttons', items: [{ words: 'Submit', look: 'primary' }] };
const email = (value, more = {}) => ({ kind: 'field', label: 'Email', value, ...more });

/* Accessible modal */
const deleting = (more = {}, pins = []) => ({
  kind: 'dialog',
  title: 'Delete this project?',
  ...more,
  parts: [
    { kind: 'words', words: 'Its files and history go too. You can’t undo this.' },
    { kind: 'buttons', end: true, items: [{ words: 'Cancel', pin: pins[0] }, { words: 'Delete project', look: 'danger', icon: 'trash-2', pin: pins[1] }] },
  ],
});

/* Sortable data table */
const PEOPLE = [
  ['Ada Lovelace', 'Permits'],
  ['Alan Turing', 'Roads'],
  ['Grace Hopper', 'Permits'],
];
const people = (more = {}) => ({ kind: 'table', caption: 'Team members', heads: ['Name', 'Team'], sorted: 0, rows: PEOPLE, page: 'Page 1 of 4', ...more });

/* Login form */
const NO_MATCH = 'That email and password don’t match. Check them and try again.';
const username = (pin) => ({ kind: 'field', label: 'Email or username', value: 'alex@example.com', pins: { box: pin } });
const password = (value, pin) => ({ kind: 'field', label: 'Password', value, pins: { box: pin } });
const signIn = (more = {}) => ({ kind: 'buttons', items: [{ words: 'Sign in', look: 'primary', icon: 'log-in', ...more }] });

/* Responsive navigation */
const MENU = [{ words: 'Home', on: true }, { words: 'About', more: true }, { words: 'Contact' }];

const PAGES = {
  'form-validation': {
    lead: 'What people see and hear, and the code behind it.',
    minutes: 3,
    key: ['Every part has a job in the code', 'Three moments: before, wrong and right', 'Ready to copy in Vue, React or HTML'],
    anatomy: {
      title: 'Anatomy of a field with an error',
      alt: 'An Email field with “alex@” in it. Above the box, in red: “Enter an email address, like name@example.com”. The box has a red border. A Submit button is under it.',
      picture: [email('alex@', { error: EMAIL_HELP, pins: { label: 1, error: 2, box: 3 } }), { kind: 'buttons', items: [{ words: 'Submit', look: 'primary', pin: 4 }] }],
      code: [
        [1, '<label for="email">Email</label>'],
        [2, '<p id="email-error">\n  Enter an email address,\n  like name@example.com\n</p>'],
        [0, '<input id="email" type="email"'],
        [3, '  aria-invalid="true"'],
        [0, '  aria-describedby="email-error" />'],
        [4, '<button type="submit">Submit</button>'],
      ],
      notes: [
        ['Label', '`for` ties it to the box [labels]'],
        ['Message', '`aria-describedby` gets it read out with the box [formErrors]'],
        ['Border', '`aria-invalid` says in code what red says to the eye [useOfColor]'],
        ['Button', 'Never turned off. Pressing it shows what’s missing'],
      ],
    },
    moments: [
      { title: 'They arrive', picture: [email(''), submit], see: 'A label and an empty box', hear: '“Email, edit”', code: 'Nothing yet. Don’t show an error before they start' },
      { title: 'They get it wrong', picture: [email('alex@', { error: EMAIL_HELP }), submit], see: 'How to fix it, next to the box [suggestion]', hear: `“Email, edit, invalid entry. ${EMAIL_HELP}”`, code: 'Shows the message, and moves to the box [formErrors]' },
      { title: 'They fix it', picture: [email('alex@example.com'), submit], see: 'The error goes when they submit', hear: '“Email, edit”', code: 'Sends `submit` with the address' },
    ],
    do: { text: 'Say what to type.', picture: [email('alex@', { error: EMAIL_HELP })] },
    dont: { text: 'Say it’s wrong and stop there.', picture: [email('alex@', { error: 'Invalid input' })] },
    example: {
      title: 'With more than one field',
      text: 'Each field checks itself when people leave it, and again when they submit.',
      alt: 'A form with a name, an email address and a phone number. Only the email address has an error.',
      picture: [{ kind: 'field', label: 'Full name', value: 'Alex Rivera' }, email('alex@', { error: EMAIL_HELP }), { kind: 'field', label: 'Phone', value: '555-010-0142' }, { kind: 'buttons', items: [{ words: 'Create account', look: 'primary' }] }],
    },
    choices: [
      { when: 'One answer, or a few' },
      { when: 'Someone signing in', to: '/patterns/login-form', label: 'Login form' },
      { when: 'A long form with several errors', to: '/guidelines/patterns/error-handling', label: 'Error handling' },
      { when: 'A question that needs a yes or no first', to: '/patterns/accessible-modal', label: 'Accessible modal' },
    ],
    everyone: [
      { icon: 'tag', title: 'Keep the label where people can see it', body: 'A hint inside the box disappears as soon as they type', cite: 'placeholders' },
      { icon: 'volume-2', title: 'Tie the message to the field', body: 'Then it’s read out with the field, not lost further down', cite: 'formErrors' },
      { icon: 'keyboard', title: 'Take people to the problem', body: 'Move to the first field that needs fixing', cite: 'formErrors' },
      { icon: 'palette', title: 'Use words as well as red', body: 'Some people can’t see the color', cite: 'useOfColor' },
    ],
    ship: ['The message says how to fix it', 'What they typed is still there', 'It works without a mouse', 'The label is always showing', 'You tried it with a screen reader', 'The server checks it too'],
  },

  'accessible-modal': {
    lead: 'Stop and ask before something people can’t undo.',
    minutes: 3,
    key: ['The browser does the hard parts for you', 'Start on the safe choice', 'Name each button after what it does'],
    anatomy: {
      title: 'Anatomy of a modal',
      alt: 'A dialog over a dimmed page. The title is “Delete this project?”, with a Close button. Under it: “Its files and history go too. You can’t undo this.” The buttons are Cancel and Delete project.',
      bare: true,
      picture: [deleting({ pins: { dialog: 1, title: 2, close: 3 } }, [4, 5])],
      code: [
        [1, '<dialog aria-labelledby="title">'],
        [2, '  <h2 id="title">\n    Delete this project?\n  </h2>'],
        [3, '  <button aria-label="Close">×</button>'],
        [4, '  <button autofocus>Cancel</button>'],
        [5, '  <button>Delete project</button>'],
        [0, '</dialog>'],
      ],
      notes: [
        ['Dialog', '`showModal()` opens it. Nothing behind it can be used [showModal]'],
        ['Title', '`aria-labelledby` makes it the dialog’s name [dialogs]'],
        ['Close', 'An × says nothing out loud, so `aria-label` names it'],
        ['Safe choice', '`autofocus` starts people here when the other choice can’t be undone [dialogs]'],
        ['Main button', 'Says what it does, not “Yes” or “OK” [confirmations]'],
      ],
    },
    moments: [
      { title: 'They open it', bare: true, picture: [deleting()], see: 'The question, with the page dimmed behind it', hear: '“Delete this project?, dialog. Cancel, button”', code: '`showModal()` opens it and moves to Cancel' },
      { title: 'They change their mind', picture: [{ kind: 'words', words: 'Harbor permits' }, { kind: 'buttons', items: [{ words: 'Delete project' }] }], see: 'The page, just as they left it', hear: '“Delete project, button”', code: 'Cancel, Close and Escape all close it. The browser goes back to the button that opened it [dialogs]' },
      { title: 'They go ahead', picture: [{ kind: 'toast', tone: 'success', words: 'Project deleted' }], see: 'The project is gone', hear: 'Nothing, unless you tell them. A toast does that', code: 'Deletes the project, then closes' },
    ],
    do: { text: 'Say what each button does.', picture: [{ kind: 'words', words: 'Delete this project?' }, { kind: 'buttons', items: [{ words: 'Cancel' }, { words: 'Delete project', look: 'danger', icon: 'trash-2' }] }] },
    dont: { text: 'Ask “Are you sure?” and make people work out what Yes means.', picture: [{ kind: 'words', words: 'Are you sure?' }, { kind: 'buttons', items: [{ words: 'No' }, { words: 'Yes', look: 'primary' }] }] },
    example: {
      title: 'On a page that deletes something',
      text: 'A button opens the dialog. Nothing is deleted until they say so.',
      alt: 'A project page with a Delete project button, and the dialog open over it.',
      bare: true,
      picture: [deleting()],
    },
    choices: [
      { when: 'Something they can’t undo, or must answer now' },
      { when: 'A quick message that something worked', to: '/patterns/toast-notification', label: 'Toast notification' },
      { when: 'News that can wait', to: '/patterns/notifications', label: 'Notifications' },
      { when: 'More than a few questions', to: '/patterns/forms', label: 'Form patterns' },
    ],
    everyone: [
      { icon: 'keyboard', title: 'Keep the keyboard inside', body: 'Tab stays in the dialog until it closes', cite: 'dialogs' },
      { icon: 'undo-2', title: 'Put people back where they were', body: 'Go back to the button that opened it', cite: 'dialogs' },
      { icon: 'x', title: 'Give more than one way out', body: 'Escape, and a Close button people can see' },
      { icon: 'hand', title: 'Don’t ask too often', body: 'People stop reading, and press Yes without thinking', cite: 'confirmations' },
    ],
    ship: ['Escape closes it', 'It starts on the safe choice', 'The buttons say what they do', 'You go back to where you were', 'It fits on a phone, with large text', 'You tried it with a screen reader'],
  },

  'sortable-data-table': {
    lead: 'Help people find a record, put them in order and compare.',
    minutes: 3,
    key: ['Headers are buttons', 'The table says which way it’s sorted', 'Search and pages keep it short'],
    anatomy: {
      title: 'Anatomy of a sortable table',
      alt: 'A table called Team members, with a Name column and a Team column. An arrow shows it’s sorted by name, A to Z. Under it: Previous, Page 1 of 4, Next.',
      picture: [people({ pins: { caption: 1, sort: 2, button: 3, page: 4 } })],
      code: [
        [1, '<caption>Team members</caption>'],
        [2, '<th scope="col" aria-sort="ascending">'],
        [3, '  <button type="button">\n    Name <span aria-hidden="true">▲</span>\n  </button>'],
        [0, '</th>'],
        [4, '<span aria-live="polite">\n  Page 1 of 4\n</span>'],
      ],
      notes: [
        ['Caption', 'Says what the table holds, so people can decide to read it [captions]'],
        ['Order', '`aria-sort` says which column, and which way [sortable]'],
        ['Header', 'A real `button`, so it works from the keyboard [sortable]'],
        ['Page', '`aria-live` reads out the new page'],
      ],
    },
    moments: [
      { title: 'They arrive', picture: [people({ sorted: -1, rows: [PEOPLE[2], PEOPLE[0], PEOPLE[1]] })], see: 'The first page of records, in the order you sent them', hear: '“Team members, table”', code: 'Shows ten rows, or as many as `pageSize` says' },
      { title: 'They press Name', picture: [people()], see: 'An arrow on Name, and the rows from A to Z', hear: '“Name, sorted ascending”', code: 'Sorts the rows, sets `aria-sort` and goes back to page 1' },
      { title: 'Their search finds nothing', picture: [people({ none: 'No rows match “zed”', page: 'Page 1 of 1' })], see: 'A line that says so, with their word in it', hear: '“Page 1 of 1”', code: 'Looks in every column as they type' },
    ],
    do: { text: 'Show which column the table is sorted by.', picture: [people({ page: '' })] },
    dont: { text: 'Leave people to work out the order.', picture: [people({ page: '', sorted: -1 })] },
    example: {
      title: 'With rows from an API',
      text: 'The page gets the records and hands them over. It shows its own message while they load, and if they don’t.',
      alt: 'The Team members table, with its rows loaded.',
      picture: [people({ page: 'Page 1 of 2' })],
    },
    choices: [
      { when: 'Records people look up or compare' },
      { when: 'A few things, each with a picture', to: '/patterns/data-display', label: 'Data display patterns' },
      { when: 'A trend, or parts of a whole', to: '/data-viz', label: 'Data visualization' },
      { when: 'Nothing to show yet', to: '/guidelines/patterns/empty-loading-states', label: 'Empty and loading states' },
    ],
    everyone: [
      { icon: 'keyboard', title: 'Sort with a button', body: 'A header you can only click leaves out keyboard users', cite: 'sortable' },
      { icon: 'volume-2', title: 'Say the order, not the arrow', body: 'Hide the ▲ from screen readers. The code already says which way', cite: 'sortable' },
      { icon: 'eye', title: 'Keep the headers in view', body: 'In a long table, people lose track of which column is which', cite: 'tableTasks' },
      { icon: 'smartphone', title: 'Let a wide table scroll by itself', body: 'Then the rest of the page still fits a small screen', cite: 'reflow' },
    ],
    ship: ['The table has a caption', 'You can sort it without a mouse', 'You can see and hear the order', 'It says when nothing matches', 'It works on a phone', 'You tried it with a screen reader'],
  },

  'login-form': {
    lead: 'Let people in quickly, and help when it doesn’t work.',
    minutes: 3,
    key: ['Let the browser fill it in', 'Show that it’s working', 'Never say which part was wrong'],
    anatomy: {
      title: 'Anatomy of a login form',
      alt: 'A form with two filled-in boxes, Email or username and Password. Under them, in red: “That email and password don’t match. Check them and try again.” Then a Sign in button.',
      picture: [username(1), password('••••••••', 2), { kind: 'error', words: NO_MATCH, pin: 3 }, signIn({ pin: 4 })],
      code: [
        [1, '<input id="username"\n  autocomplete="username" />'],
        [2, '<input id="password" type="password"\n  autocomplete="current-password" />'],
        [3, '<p role="alert">\n  That email and password don’t match.\n  Check them and try again.\n</p>'],
        [4, '<button type="submit">Sign in</button>'],
      ],
      notes: [
        ['Email or username', '`autocomplete` tells the browser what goes here [inputPurpose]'],
        ['Password', 'A password manager can fill it, so nobody has to remember it [signIn]'],
        ['Message', '`role="alert"` reads it out. It never says which one was wrong [signInErrors]'],
        ['Button', 'Says “Signing in…” while it works'],
      ],
    },
    moments: [
      { title: 'They arrive', picture: [username(), password('••••••••'), signIn()], see: 'Two boxes, often filled in already', hear: '“Email or username, edit, required”', code: 'Lets the browser or a password manager fill them in' },
      { title: 'They press Sign in', picture: [username(), password('••••••••'), signIn({ words: 'Signing in…', busy: true })], see: 'The button says it’s working', hear: '“Signing in…”, in some screen readers', code: 'Calls `login`, and turns the button off so it can’t be sent twice' },
      { title: 'It doesn’t match', picture: [username(), password(''), { kind: 'error', words: NO_MATCH }, signIn()], see: 'What happened, and what to do', hear: `“${NO_MATCH}”`, code: 'Clears the password and keeps the username' },
    ],
    do: { text: 'Say the two don’t match.', picture: [{ kind: 'error', words: NO_MATCH }, signIn()] },
    dont: { text: 'Say which one is wrong. It tells a stranger who has an account.', picture: [{ kind: 'error', words: 'Wrong password for alex@example.com' }, signIn()] },
    example: {
      title: 'Signing in against your API',
      text: 'The page sends the details, turns a refusal into words, and moves on once they’re in.',
      alt: 'The login form, filled in and ready to send.',
      picture: [username(), password('••••••••'), signIn()],
    },
    choices: [
      { when: 'A username and a password' },
      { when: 'One answer to check', to: '/patterns/form-validation', label: 'Form validation' },
      { when: 'Making a new account', to: '/patterns/forms', label: 'Form patterns' },
      { when: 'Something broke on your side', to: '/guidelines/patterns/error-handling', label: 'Error handling' },
    ],
    everyone: [
      { icon: 'key', title: 'Let password managers work', body: 'Never block pasting. Remembering a password is hard for many people', cite: 'signIn' },
      { icon: 'eye', title: 'Offer to show the password', body: 'It helps people who find typing hard', cite: 'signIn' },
      { icon: 'tag', title: 'Keep the labels showing', body: 'A hint inside the box disappears as soon as they type', cite: 'placeholders' },
      { icon: 'volume-2', title: 'Say it when it fails', body: 'The message is read out, wherever people are on the page', cite: 'statusMessages' },
    ],
    ship: ['A password manager can fill it in', 'You can paste a password', 'The message doesn’t say which was wrong', 'It shows that it’s working', 'There’s a way to get a new password', 'You tried it with a screen reader'],
  },

  'responsive-navigation': {
    lead: 'One menu that fits a wide screen and a phone.',
    minutes: 3,
    key: ['Show the links when there’s room', 'Write “Menu” on the button', 'Mark the page people are on'],
    anatomy: {
      title: 'Anatomy of a menu on a phone',
      alt: 'A Menu button with an open list under it: Home, which is highlighted as the page people are on, then About, which is open and shows Team and History, then Contact.',
      picture: [
        { kind: 'menu', nav: 1, pin: 2 },
        { kind: 'links', items: [{ words: 'Home', on: true, pin: 3 }, { words: 'About', more: true, pin: 4 }, { words: 'Team', under: true }, { words: 'History', under: true }, { words: 'Contact' }] },
      ],
      code: [
        [1, '<nav aria-label="Main">'],
        [2, '  <button aria-expanded="true"\n    aria-controls="main-menu">\n    Menu\n  </button>'],
        [3, '  <a href="/" aria-current="page">\n    Home\n  </a>'],
        [4, '  <button aria-expanded="true">\n    About\n  </button>'],
        [0, '</nav>'],
      ],
      notes: [
        ['Navigation', '`nav` and a name help people jump straight to it [menuStructure]'],
        ['Menu button', '`aria-expanded` says if the list is open [openingMenus]'],
        ['This page', '`aria-current` says what the highlight shows [menuStructure]'],
        ['Section', 'A button, because it opens a list and doesn’t go anywhere'],
      ],
    },
    moments: [
      { title: 'On a wide screen', picture: [{ kind: 'bar', items: MENU }], see: 'Every section, all the time', hear: '“Main, navigation. Home, link, current page”', code: 'Hides the Menu button when the screen is 48rem or wider' },
      { title: 'On a phone', picture: [{ kind: 'menu' }], see: 'A Menu button', hear: '“Menu, button, collapsed”', code: 'Opens the list, and changes `aria-expanded` to match' },
      { title: 'They press Escape', picture: [{ kind: 'menu' }], see: 'The open list closes', hear: '“Menu, button, collapsed”', code: 'Goes back to the button that opened it [openingMenus]' },
    ],
    do: { text: 'Write Menu on the button.', picture: [{ kind: 'menu' }] },
    dont: { text: 'Leave three lines on their own.', picture: [{ kind: 'menu', icon: true }] },
    example: {
      title: 'In a Vue Router app',
      text: 'The layout hands over the sections and the address people are on, so the right link is marked.',
      alt: 'A site’s top bar with Home, Products and Support. Home is marked as the page people are on.',
      picture: [{ kind: 'bar', items: [{ words: 'Home', on: true }, { words: 'Products', more: true }, { words: 'Support' }] }],
    },
    choices: [
      { when: 'A handful of sections' },
      { when: 'Many pages, or several levels', to: '/patterns/navigation', label: 'Navigation patterns' },
      { when: 'Deciding what the sections are', to: '/guidelines/content-organization-navigation', label: 'Content organization' },
      { when: 'What sits around the menu', to: '/patterns/layout', label: 'Layout patterns' },
    ],
    everyone: [
      { icon: 'eye', title: 'Show the links when there’s room', body: 'People use a hidden menu less, and take longer', cite: 'hiddenMenus' },
      { icon: 'keyboard', title: 'Let Escape close it', body: 'Then go back to the button that opened it', cite: 'openingMenus' },
      { icon: 'list', title: 'Use a plain list of links', body: 'Skip `role="menu"`. It promises keys that a site’s menu doesn’t need', cite: 'openingMenus' },
      { icon: 'tag', title: 'Use a word, not just an icon', body: 'Not everyone knows what three lines mean' },
    ],
    ship: ['The links show when there’s room', 'The button says Menu', 'You can use it without a mouse', 'Escape closes it', 'This page is marked', 'You tried it with a screen reader'],
  },

  'toast-notification': {
    lead: 'Tell people it worked, without getting in the way.',
    minutes: 2,
    key: ['Short, and only for good news or small problems', 'Errors stay until people close them', 'Never the only way to do something'],
    anatomy: {
      title: 'Anatomy of a toast',
      alt: 'A small message with a green check: “Your profile is saved”. It has a Dismiss button.',
      bare: true,
      picture: [{ kind: 'toast', tone: 'success', words: 'Your profile is saved', pins: { region: 1, words: 2, close: 3 } }],
      code: [
        [1, '<div role="status" aria-live="polite">'],
        [2, '  <span>Your profile is saved</span>'],
        [3, '  <button aria-label="Dismiss">×</button>'],
        [0, '</div>'],
        [4, 'setTimeout(() => dismiss(id), 5000);'],
      ],
      notes: [
        ['Region', '`role="status"` gets messages read out. Put it on the page before you need it [statusMessages]'],
        ['Message', 'One short line that says what happened'],
        ['Dismiss', 'An × says nothing out loud, so `aria-label` names it'],
        ['Timer', 'Five seconds or more. Errors don’t have one'],
      ],
    },
    moments: [
      { title: 'They save', bare: true, picture: [{ kind: 'toast', tone: 'success', words: 'Your profile is saved' }], see: 'A small message in the corner', hear: '“Your profile is saved”, without being moved', code: '`show` adds it to the region' },
      { title: 'Five seconds go by', picture: [{ kind: 'field', label: 'Display name', value: 'Alex' }, { kind: 'buttons', items: [{ words: 'Save', look: 'primary', icon: 'save' }] }], see: 'The message goes', hear: 'Nothing', code: 'The timer takes it away' },
      { title: 'It doesn’t save', bare: true, picture: [{ kind: 'toast', tone: 'danger', words: 'Your profile couldn’t be saved. Try again.' }], see: 'A message that stays', hear: '“Your profile couldn’t be saved. Try again.”', code: 'No timer. It waits for Dismiss' },
    ],
    do: { text: 'Say what happened.', bare: true, picture: [{ kind: 'toast', tone: 'success', words: 'Project deleted' }] },
    dont: { text: 'Hide the only Undo in a message that disappears.', bare: true, picture: [{ kind: 'toast', tone: 'success', words: 'Project deleted', action: 'Undo' }] },
    example: {
      title: 'Confirming a save',
      text: 'One region for the whole app. Any page can send it a message.',
      alt: 'A settings page with a Display name box and a Save button, and a toast that says “Your profile is saved”.',
      picture: [{ kind: 'field', label: 'Display name', value: 'Alex' }, { kind: 'buttons', items: [{ words: 'Save', look: 'primary', icon: 'save' }] }, { kind: 'toast', tone: 'success', words: 'Your profile is saved' }],
    },
    choices: [
      { when: 'Something worked, and there’s nothing to do' },
      { when: 'They have to decide something', to: '/patterns/accessible-modal', label: 'Accessible modal' },
      { when: 'One answer is wrong', to: '/patterns/form-validation', label: 'Form validation' },
      { when: 'It matters to the whole page', to: '/patterns/notifications', label: 'Notifications' },
    ],
    everyone: [
      { icon: 'timer', title: 'Give people time', body: 'Some need longer to read. Keep anything important until they close it', cite: 'timing' },
      { icon: 'volume-2', title: 'Say it without moving people', body: 'They hear it, and stay where they are', cite: 'statusMessages' },
      { icon: 'palette', title: 'Use words as well as color', body: 'Green or red alone doesn’t say what happened', cite: 'useOfColor' },
      { icon: 'keyboard', title: 'Make Dismiss a real button', body: 'Then it works from the keyboard, and has a name' },
    ],
    ship: ['It says what happened', 'Errors stay until they’re closed', 'You can close it without a mouse', 'Nothing important is only here', 'It doesn’t cover what people need', 'You tried it with a screen reader'],
  },
};

/**
 * Turns [key] into the source's number, counted in reading order. A source
 * keeps its number when it's cited again, marked "+" so only the first gets the link back.
 */
const numbered = (page) => {
  const order = [];
  const cite = (key) => {
    if (!SOURCES[key]) throw new Error(`patternPages: there's no source called "${key}"`);
    const again = order.includes(key);
    if (!again) order.push(key);
    return { cite: order.indexOf(key) + 1, again };
  };
  const read = (text) =>
    text.replace(/\[(\w+)\]/g, (_, key) => {
      const { cite: number, again } = cite(key);
      return `[${number}${again ? '+' : ''}]`;
    });
  const anatomy = { ...page.anatomy, notes: page.anatomy.notes.map(([title, body]) => [title, read(body)]) };
  const moments = page.moments.map((moment) => ({ ...moment, see: read(moment.see), hear: read(moment.hear), code: read(moment.code) }));
  const everyone = page.everyone.map((item) => (item.cite ? { ...item, ...cite(item.cite) } : item));
  return { ...page, anatomy, moments, everyone, sources: order.map((key) => SOURCES[key]) };
};

export const patternPages = Object.fromEntries(Object.entries(PAGES).map(([slug, page]) => [slug, numbered(page)]));
