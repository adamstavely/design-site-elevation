<template>
  <DocDemo :label="label" class="contrast-card" :data-scheme="scheme">
    <div ref="card" class="card">
      <p class="name">{{ scheme === 'light' ? 'Light' : 'Dark' }}</p>
      <div v-for="(row, i) in ROWS" :key="row.name" class="row">
        <DocPin :n="i + 1" />
        <strong v-if="row.name === 'Heading'" class="title" data-measure="color">Site visit 12</strong>
        <span v-else-if="row.name === 'Secondary text'" class="soft" data-measure="color">Due Friday</span>
        <span v-else-if="row.name === 'Link'" class="link" data-measure="color">Filing guide</span>
        <span v-else-if="row.name === 'Field border'" class="field" data-measure="border-top-color">Notes</span>
        <span v-else-if="row.name === 'Error'" class="error" data-measure="color"><AppIcon name="circle-alert" />Photo missing</span>
        <span v-else class="action" data-measure="color">Send report</span>
        <span class="ratio">{{ ratios[i] ?? '–' }}</span>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
/** One card in one theme. Every ratio is measured from the colors on the page, so it can't drift from the tokens. */
import { computed, onMounted, ref } from 'vue';
import { contrast, ratioLabel, toRgba } from '../../../design-blocks/color.js';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';

const props = defineProps({ scheme: { type: String, default: 'light', validator: (v) => ['light', 'dark'].includes(v) } });

const ROWS = ['Heading', 'Secondary text', 'Link', 'Field border', 'Error', 'Button label'].map((name) => ({ name }));
const card = ref(null);
const ratios = ref([]);
const label = computed(() => `A card in the ${props.scheme} theme. ${ROWS.map(({ name }, i) => (ratios.value[i] ? `${name}: ${ratios.value[i].replace(':', ' to ')}.` : `${name}.`)).join(' ')}`);

onMounted(() => {
  const read = (el, prop) => toRgba(getComputedStyle(el).getPropertyValue(prop));
  const page = read(card.value, 'background-color');
  ratios.value = [...card.value.querySelectorAll('[data-measure]')].map((el) => {
    const own = read(el, 'background-color');
    // A button's label is read against the button. Everything else sits on the card
    return ratioLabel(contrast(read(el, el.dataset.measure), own[3] && el.dataset.measure === 'color' ? own : page));
  });
});
</script>

<style scoped>
.contrast-card { min-width: 0; }
.contrast-card[data-scheme='light'] { color-scheme: light; }
.contrast-card[data-scheme='dark'] { color-scheme: dark; }
.card { padding: 18px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-base); color: var(--tc-text-primary); font-size: 14px; }
.card[class] .name { margin: 0; font-size: 12px; line-height: 18px; color: var(--tc-text-secondary); }
.row { display: flex; align-items: center; gap: 10px; min-height: 22px; margin-top: 12px; }
.card[class] .title { color: var(--tc-text-primary); font-size: 18px; line-height: 27px; font-weight: 600; }
.soft { color: var(--tc-text-secondary); }
.link { color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
.field { width: 120px; padding: 4px 10px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); font-size: 13px; line-height: 20px; }
.error { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--tc-status-danger-fg); }
.error .app-icon { font-size: 14px; }
.action { padding: 5px 12px; border-radius: var(--app-radius-field); background: var(--app-action); color: var(--app-text-on-action); font-weight: 500; line-height: 21px; }
.ratio { margin-left: auto; padding: 1px 6px; border-radius: 99px; background: var(--tc-fill-default); font-size: 11px; line-height: 17px; font-weight: 600; white-space: nowrap; }
</style>
