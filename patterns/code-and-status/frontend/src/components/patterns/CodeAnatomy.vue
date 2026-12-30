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
  <ol class="anatomy-notes">
    <li v-for="([title, body], index) in notes" :key="title" class="anatomy-note">
      <UiNumber size="sm">{{ index + 1 }}</UiNumber>
      <div class="min-w-0"><h3 class="font-semibold text-ink-strong">{{ title }}</h3><p class="text-ink-secondary"><PatternText :text="body" /></p></div>
    </li>
  </ol>
</template>

<script setup>
import { UiCodeText, UiGridPanel, UiNumber } from '../ui';
import PatternText from './PatternText.vue';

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
.anatomy-notes {
  @apply mt-3 grid sm:grid-cols-2 overflow-hidden rounded-card border border-line bg-surface-raised;
}
/* Hairlines between notes: each draws its own top and left ones, and the outer ones sit under the card's edge */
.anatomy-note {
  @apply flex items-start gap-3 -mt-px -ml-px border-t border-l border-line px-5 py-4;
}
/* A last note on its own takes the whole row */
.anatomy-note:last-child:nth-child(odd) {
  @apply sm:col-span-2;
}
</style>
