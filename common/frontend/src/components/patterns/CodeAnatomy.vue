<template>
  <div class="anatomy">
    <UiGridPanel flush class="anatomy-picture"><slot /></UiGridPanel>
    <ol class="anatomy-code" aria-label="The code">
      <li v-for="([number, line], index) in code" :key="index" class="anatomy-line">
        <span class="anatomy-mark"><span v-if="number" class="anatomy-number"><span class="sr-only">Part </span>{{ number }}</span></span>
        <UiCodeText :code="line" class="anatomy-text" />
      </li>
    </ol>
  </div>
  <AnatomyNotes :notes="notes" />
</template>

<script setup>
import { UiCodeText, UiGridPanel } from '../ui';
import AnatomyNotes from './AnatomyNotes.vue';

/** A picture (the slot) beside the code that makes it, with the same numbers on both, and a note for each number underneath */
defineProps({
  /** Each [number, line]; 0 for a line with no note */
  code: { type: Array, required: true },
  /** Each [title, body], in the order of the numbers */
  notes: { type: Array, required: true },
});
</script>

<style scoped>
.anatomy {
  @apply grid md:grid-cols-9 overflow-hidden rounded-card border border-line;
}
.anatomy-picture {
  @apply grid place-items-center md:col-span-4;
}
.anatomy-code {
  @apply min-w-0 md:col-span-5 flex flex-col gap-1.5 bg-codeblock p-5 font-code text-xs leading-relaxed text-codeblock-ink;
}
.anatomy-line {
  @apply flex items-start gap-3;
}
.anatomy-mark {
  @apply flex-none w-6;
}
.anatomy-number {
  @apply grid place-items-center w-6 h-6 rounded-pill bg-codeblock-ink font-ui font-semibold text-codeblock;
}
.anatomy-text {
  @apply min-w-0 py-0.5 whitespace-pre-wrap;
  overflow-wrap: anywhere;
}
</style>
