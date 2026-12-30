<template>
  <ol class="anatomy-notes">
    <li v-for="([title, body], index) in notes" :key="title" class="anatomy-note">
      <UiNumber size="sm">{{ index + 1 }}</UiNumber>
      <div class="min-w-0"><h3 class="font-semibold text-ink-strong">{{ title }}</h3><p class="text-ink-secondary"><PatternText :text="body" /></p></div>
    </li>
  </ol>
</template>

<script setup>
import { UiNumber } from '../ui';
import PatternText from './PatternText.vue';

/** What each numbered part of the picture above is, two to a row */
defineProps({
  /** Each [title, body], in the order of the numbers */
  notes: { type: Array, required: true },
});
</script>

<style scoped>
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
