// The Text input page, /components/text-input. This is the example to copy for a
// new component page: see COMPONENT_TEMPLATE_GUIDE.md for what goes in each part.
import TextInputAnatomy from '../../components/component-page/TextInputAnatomy.vue';
import UiInput from '../../components/ui/UiInput.vue';
import { attribute, tag } from './code.js';

const ERROR = 'Enter an email address, like name@example.com';
const HINT = 'We’ll send your receipt here';

const picture = (props, more = {}) => ({ component: UiInput, props, ...more });
const email = (value, props = {}, more = {}) => picture({ label: 'Email', modelValue: value, ...props }, more);

export default {
  /** Its id in the component library, for its status, versions and files */
  id: 'input',
  slug: 'text-input',
  title: 'Text input',
  lead: 'A box for a short answer, with its label and help.',
  minutes: 4,
  spot: 'foundations/components',
  key: ['For short answers people type', 'Always has a label they can see', 'Says how to fix a mistake, next to the box'],

  tryIt: {
    component: UiInput,
    value: 'alex@example.com',
    settings: [
      { name: 'label', label: 'Label', kind: 'text', start: 'Email' },
      { name: 'hint', label: 'Hint', kind: 'text', start: HINT },
      { name: 'size', label: 'Size', kind: 'choice', start: 'md', options: [{ value: 'sm', label: 'Small' }, { value: 'md', label: 'Medium' }] },
      { name: 'wrong', label: 'Show an error', kind: 'yes', start: false },
      { name: 'readonly', label: 'Read only', kind: 'yes', start: false },
    ],
    props: ({ label, hint, size, wrong, readonly }) => ({ label, hint, size, readonly, error: wrong ? ERROR : '', type: 'email', autocomplete: 'email' }),
    code: ({ label, hint, size, wrong, readonly }) => {
      const small = size === 'sm';
      const note = wrong ? ERROR : hint;
      const noteId = wrong ? 'email-error' : 'email-hint';
      const markup = (framework) => {
        const react = framework === 'react';
        const forId = react ? 'htmlFor' : 'for';
        return [
          `<label ${forId}="email">${escape(label)}</label>`,
          tag('input', [
            'id="email"',
            'type="email"',
            react ? 'autoComplete="email"' : 'autocomplete="email"',
            react && 'value={email}',
            react && !readonly && 'onChange={(event) => setEmail(event.target.value)}',
            readonly && (react ? 'readOnly' : 'readonly'),
            wrong && 'aria-invalid="true"',
            note && `aria-describedby="${noteId}"`,
          ]),
          note && `<p id="${noteId}">${escape(note)}</p>`,
        ]
          .filter(Boolean)
          .join('\n');
      };
      return {
        vue: tag('UiInput', [
          'v-model="email"',
          attribute('label', label),
          hint && attribute('hint', hint),
          wrong && attribute('error', ERROR),
          small && 'size="sm"',
          readonly && 'readonly',
          'type="email"',
          'autocomplete="email"',
        ]),
        react: markup('react'),
        html: markup('html'),
      };
    },
  },

  anatomy: {
    title: 'Anatomy of a text input',
    picture: TextInputAnatomy,
    alt: `Two Email boxes. The first has its label above and “${HINT}” under it. The second has “alex@” in it, a red border, and “${ERROR}” under it in red.`,
    code: [
      [0, '<UiInput'],
      [0, '  v-model="email"'],
      [1, '  label="Email"'],
      [2, '  type="email"'],
      [3, `  hint="${HINT}"`],
      [4, '  :error="emailError"'],
      [0, '/>'],
    ],
    notes: [
      ['Label', 'What to type. It’s always there [labels]'],
      ['Box', 'As wide as the answer they’ll type'],
      ['Hint', 'Extra help, if they need it'],
      ['Error message', 'What’s wrong, and how to fix it. It takes the hint’s place [errors]'],
    ],
  },

  kinds: [
    { title: 'Plain', body: 'Most of the time', picture: picture({ label: 'Phone' }) },
    { title: 'With a hint', body: 'When the label isn’t enough', picture: picture({ label: 'Phone', hint: 'Include the area code' }) },
    { title: 'With an icon', body: 'For a search', picture: picture({ label: 'Find a permit', icon: 'search' }) },
    { title: 'With a unit', body: 'For weight, size or time', picture: picture({ label: 'Weight', modelValue: '25', suffix: 'kg' }) },
  ],

  states: [
    { title: 'Empty', picture: email(''), see: 'A label and an empty box', hear: '“Email, edit”', code: 'Nothing extra' },
    { title: 'In use', picture: email('alex', {}, { focused: true }), see: 'A thick blue border [focus]', hear: '“Email, edit, alex”', code: '`:focus`' },
    { title: 'Wrong', picture: email('alex@', { error: ERROR }), see: 'A message and a red border [color]', hear: '“Email, edit, invalid entry”, then the message', code: '`aria-invalid` and `aria-describedby`' },
    { title: 'Read only', picture: email('alex@example.com', { readonly: true }), see: 'The same box. Say nearby why they can’t change it', hear: '“Email, edit, read only”', code: '`readonly`' },
  ],

  do: { text: 'Keep the label above the box.', picture: email('') },
  dont: { text: 'Put the label inside. It’s gone once they type.', picture: picture({ label: 'Email', hideLabel: true, placeholder: 'Email' }) },

  settings: [
    { name: 'label', type: 'Text', text: 'What to type. Always set it' },
    { name: 'hint', type: 'Text', text: 'Extra help, under the box' },
    { name: 'error', type: 'Text', text: 'What’s wrong, and how to fix it' },
    { name: 'size', type: '`sm` or `md`', text: 'How tall the box is. Starts as `md`' },
    { name: 'icon', type: 'Icon name', text: 'A picture inside the box, like `search`' },
    { name: 'suffix', type: 'Text', text: 'A unit after the answer, like `kg`' },
    { name: 'readonly', type: 'Yes or no', text: 'They can read and copy it, but not change it' },
  ],

  choices: [
    { when: 'A short answer' },
    { when: 'A long answer', label: 'Text area' },
    { when: 'A choice from a list', label: 'Select' },
    { when: 'A date', label: 'Date picker' },
  ],

  everyone: [
    { icon: 'tag', title: 'Always show the label', body: 'A hint inside the box goes away as soon as they type', cite: 'labels' },
    { icon: 'palette', title: 'Use words as well as red', body: 'Some people can’t see the color', cite: 'color' },
    { icon: 'contrast', title: 'Make the border easy to see', body: 'It needs a contrast of 3 to 1 or more', cite: 'contrast' },
    { icon: 'zap', title: 'Let the browser fill it in', body: 'Set `autocomplete`, so people type less', cite: 'autofill' },
  ],

  ship: ['The label is always showing', 'The error says how to fix it', 'It works without a mouse', 'You tried it with a screen reader', '`autocomplete` is set', 'It still fits at 400% zoom'],

  related: [
    { to: '/patterns/forms', label: 'Form patterns' },
    { to: '/patterns/form-validation', label: 'Form validation' },
  ],
};

function escape(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}
