<template>
  <UiPanel flush>
    <UiGridPanel flush><div class="sheet"><DataVizArt name="figures/cheatsheet-compact" alt="The wide cheatsheet: a numbered card for each of the eight groups, with a drawing of every pattern in it." /></div></UiGridPanel>
    <ul class="divide-y divide-line border-t border-line">
      <li v-for="sheet in SHEETS" :key="sheet.file" class="row">
        <div class="min-w-0 flex-1">
          <h3 class="text-base font-semibold text-ink-strong">{{ sheet.title }}</h3>
          <p class="text-sm text-ink-secondary">{{ sheet.body }}</p>
        </div>
        <UiButton icon="download" :href="`/svgs/data-viz/figures/${sheet.file}.svg`" :download="`dashboard-patterns-${sheet.file}.svg`">Download SVG<span class="sr-only">: {{ sheet.title }}</span></UiButton>
      </li>
    </ul>
  </UiPanel>
</template>

<script setup>
import { UiButton, UiGridPanel, UiPanel } from '../ui';
import DataVizArt from './DataVizArt.vue';

/** All the dashboard patterns on one page, to download */
const SHEETS = [
  { file: 'cheatsheet-compact', title: 'Wide cheatsheet', body: 'Two columns, for a screen or a landscape page' },
  { file: 'cheatsheet-vertical', title: 'Tall cheatsheet', body: 'One column, for a portrait page' },
];
</script>

<style scoped>
.sheet {
  @apply mx-auto max-w-md overflow-hidden rounded-tile bg-surface-raised;
}
.row {
  @apply flex flex-wrap items-center gap-3 px-5 py-3;
}
</style>
