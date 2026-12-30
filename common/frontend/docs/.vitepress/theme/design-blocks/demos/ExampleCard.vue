<template>
  <DocDemo :label="label || described" :plain="plain">
    <p v-if="toast" class="toast md-example"><span>{{ toast }}</span><span class="undo">{{ actions[0] }}</span></p>
    <div v-else class="card md-example" :class="{ wide }">
      <p v-if="band" class="band">{{ band }}</p>
      <IconLine v-if="status.length" :icon="status[0]" :tone="status[2]">{{ status[1] }}</IconLine>
      <p v-if="over" class="over">{{ over }}</p>
      <p v-if="title" class="title"><AppIcon v-if="icon" :name="icon" />{{ title }}</p>
      <p v-if="text || link">{{ text }} <span v-if="link" class="link">{{ link }}</span></p>
      <div v-if="facts.length" class="facts"><p v-for="fact in facts" :key="fact">{{ fact }}</p></div>
      <div v-if="ticks.length" class="ticks"><CheckLine v-for="[on, words, count] in ticks" :key="words" :on="on" :count="count">{{ words }}</CheckLine></div>
      <p v-if="code" class="code">{{ code }}</p>
      <p v-if="log.length" class="log"><span v-for="row in log" :key="row">{{ row }}</span></p>
      <div v-if="lines.length" class="lines" :class="{ under: icon }">
        <IconLine v-for="[name, words, tone] in lines" :key="words" :icon="name" :tone="tone">{{ words }}</IconLine>
      </div>
      <div v-if="options.length" class="options"><p v-for="option in options" :key="option"><AppIcon v-if="examples" name="corner-down-right" />{{ option }}</p></div>
      <div v-if="field" class="field"><span>{{ field }}</span><span class="box">{{ value }}</span></div>
      <p v-else-if="value" class="box">{{ value }}</p>
      <p v-if="chip"><span class="md-badge md-badge--neutral">{{ chip }}</span></p>
      <p v-if="chips.length" class="chips"><span v-for="name in chips" :key="name" class="md-badge md-badge--accent">{{ name }}</span></p>
      <div v-if="actions.length" class="actions"><UiButton v-for="(action, i) in actions" :key="action" size="sm" :variant="i ? 'secondary' : 'primary'">{{ action }}</UiButton></div>
      <p v-if="note" class="note">{{ note }}</p>
    </div>
  </DocDemo>
</template>

<script setup>
import { computed } from 'vue';
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import CheckLine from './CheckLine.vue';
import DocDemo from './DocDemo.vue';
import IconLine from './IconLine.vue';

/**
 * A small message, question or field from an app, for do and don't and for
 * cards. Its description for screen readers is its own words, in order.
 */
const props = defineProps({
  /** A quiet line over the title */
  over: { type: String, default: '' },
  title: { type: String, default: '' },
  icon: { type: String, default: '' },
  /** One line in place of the title: [icon, words, tone] */
  status: { type: Array, default: () => [] },
  text: { type: String, default: '' },
  /** A link after the text */
  link: { type: String, default: '' },
  /** Quiet lines, like details about a person */
  facts: { type: Array, default: () => [] },
  /** Checkboxes: [ticked, words, how many] */
  ticks: { type: Array, default: () => [] },
  code: { type: String, default: '' },
  log: { type: Array, default: () => [] },
  /** [icon, words, tone] */
  lines: { type: Array, default: () => [] },
  options: { type: Array, default: () => [] },
  /** The options are examples to start from */
  examples: { type: Boolean, default: false },
  /** A field's label, and what's typed in it */
  field: { type: String, default: '' },
  value: { type: String, default: '' },
  chip: { type: String, default: '' },
  /** Labels in the accent color */
  chips: { type: Array, default: () => [] },
  /** Buttons: the first is the main one */
  actions: { type: Array, default: () => [] },
  note: { type: String, default: '' },
  /** A colored band across the top */
  band: { type: String, default: '' },
  /** A short message at the edge of the screen instead of a card */
  toast: { type: String, default: '' },
  label: { type: String, default: '' },
  /** Room for a longer line or two buttons, with the text in a quieter color */
  wide: { type: Boolean, default: false },
  /** No grid panel behind it: for ::: story */
  plain: { type: Boolean, default: false },
});
const described = computed(() => {
  const p = props;
  const parts = [p.toast, p.band, p.status[1], p.over, p.title, p.text, p.link && `Link: ${p.link}`, ...p.facts, ...p.ticks.map(([on, words, count]) => `Checkbox, ${on ? 'ticked' : 'empty'}: ${words}${count ? `, ${count}` : ''}`), p.code, ...p.log, ...p.lines.map((l) => l[1]), ...p.options,
    p.field ? `${p.field}: ${p.value || 'empty'}` : p.value && `A text field with “${p.value}”`, p.chip, p.chips.join(', '), p.actions.length && `Buttons: ${p.actions.join(', ')}`, p.note];
  return `Example. ${parts.filter(Boolean).map((x) => (/[.?!…”]$/.test(x) ? x : `${x}.`)).join(' ')}`;
});
</script>

<style scoped>
.card { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; width: 270px; max-width: 100%; box-sizing: border-box; overflow: hidden; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
.wide { width: 300px; }
.wide > p:not(.title, .line) { color: var(--tc-text-secondary); }
.title { display: flex; align-items: center; gap: 9px; font-weight: 600; color: var(--tc-text-strong); }
.title .app-icon { font-size: 16px; }
/* `over` sits close to its title */
.over { margin-bottom: -8px; color: var(--tc-text-secondary); }
.title + p, .title + .lines { margin-top: -4px; }
.link { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.code { padding: 8px; border-radius: var(--app-radius-md); background: var(--tc-fill-default); font: 12px/1.5 var(--tc-font-mono); overflow-wrap: anywhere; }
.log span { display: block; font: 12px/1.7 var(--tc-font-mono); }
.lines, .ticks { display: grid; gap: 6px; }
.facts { color: var(--tc-text-secondary); }
.title + .facts { margin-top: -8px; }
.under { padding-left: 25px; }
.options { display: grid; gap: 6px; }
.options p { display: flex; align-items: center; gap: 8px; padding: 5px 10px; border: 1px solid var(--app-border); border-radius: var(--app-radius-md); }
.options .app-icon { flex-shrink: 0; font-size: 14px; color: var(--tc-text-secondary); }
.field { display: grid; gap: 4px; font-size: 12px; font-weight: 500; }
.box { box-sizing: border-box; min-height: 32px; padding: 6px 10px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); font-size: 13px; line-height: 18px; font-weight: 400; color: var(--tc-text-secondary); }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; }
.note { font-size: 12px; color: var(--tc-text-secondary); }
.band { margin: -14px -14px 0; padding: 7px 14px; border-bottom: 1px solid var(--tc-status-warning-border); background: var(--tc-status-warning-bg); font-weight: 600; color: var(--tc-status-warning-fg); }
.toast { display: flex; align-items: center; gap: 18px; padding: 10px 14px; border-radius: var(--app-radius-lg); background: var(--app-action); color: var(--app-text-on-action); }
.undo { font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
</style>
