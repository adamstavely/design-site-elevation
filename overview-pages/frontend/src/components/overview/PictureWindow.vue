<template>
  <UiGridPanel tag="figure">
    <!-- Drawn with the kit's real controls, so it's inert: seen, but not focusable or announced -->
    <div class="window" inert>
      <div class="window-head"><slot name="head"><strong class="font-semibold">{{ title }}</strong></slot><slot name="status" /></div>
      <div :class="{ 'window-body': !flush }"><slot /></div>
    </div>
    <figcaption class="sr-only">{{ description }}</figcaption>
  </UiGridPanel>
</template>

<script setup>
import { UiGridPanel } from '../ui';

/** An overview's picture: a small app window on the grid panel. Pictures change shape by the window's own width: `@container window (min-width: …)`. */
defineProps({
  title: { type: String, default: '' },
  /** What the picture shows, in words */
  description: { type: String, required: true },
  /** No padding around the content */
  flush: { type: Boolean, default: false },
});
</script>

<style scoped>
.window {
  @apply overflow-hidden rounded-card border border-line-strong bg-surface-raised text-base text-ink shadow-overlay;
  container: window / inline-size;
}
.window-head {
  @apply flex flex-wrap items-center gap-3 px-5 py-3 border-b border-line;
}
.window-body {
  @apply p-4 sm:p-5.5;
}
</style>
