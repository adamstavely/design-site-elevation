<template>
  <div class="ruler">
    <span v-if="number" class="ruler-pin"><PartPin :number="number" /></span>
    <LoupeBox v-for="(size, index) in SIZES" :key="size.width" class="ruler-mark" :class="[`ruler-mark-${index + 1}`, { 'ruler-mark-extra': index % 2 }]" :left="place(size.width)" top="0">
      <span class="ruler-line" /><span class="ruler-label">{{ size.width }}px</span>
    </LoupeBox>
    <LoupeBox class="ruler-you" :left="place(EXAMPLE.width)" top="0"><span class="ruler-you-label">{{ EXAMPLE.width }}px</span></LoupeBox>
  </div>
</template>

<script setup>
import { EXAMPLE, SIZES } from '../../data/loupePage.js';
import LoupeBox from '../loupe/LoupeBox.vue';
import PartPin from '../patterns/PartPin.vue';

/** A drawing of Loupe's ruler: a mark at each width where the layout changes, and a red line for the window */
defineProps({
  number: { type: Number, default: 0 },
});

// Loupe draws its ruler 1920 pixels wide, or wider on a wider window
const place = (width) => `${(width / 1920) * 100}%`;
</script>

<style scoped>
.ruler {
  @apply relative h-9 overflow-hidden bg-surface-raised;
  container: ruler / inline-size;
}
.ruler-pin {
  @apply absolute left-3 top-1.5;
}
.ruler-mark {
  @apply absolute flex flex-col items-center -translate-x-1/2;
}
.ruler-line {
  @apply w-0.5 h-3.5 bg-current;
}
.ruler-label {
  @apply text-2xs text-ink-secondary;
}
.ruler-mark-1 { @apply text-chart-1; }
.ruler-mark-2 { @apply text-chart-2; }
.ruler-mark-3 { @apply text-chart-3; }
.ruler-mark-4 { @apply text-chart-4; }
.ruler-mark-5 { @apply text-chart-5; }
.ruler-you {
  @apply absolute h-full border-l-2 border-danger-solid;
}
.ruler-you-label {
  @apply block pl-1 bg-surface-raised text-2xs font-semibold text-danger;
}
/* Too narrow for every label: keep every other one */
@container ruler (max-width: 34rem) {
  .ruler-mark-extra .ruler-label {
    @apply invisible;
  }
}
</style>
