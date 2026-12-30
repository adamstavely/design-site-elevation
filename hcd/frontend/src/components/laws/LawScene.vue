<template>
  <svg class="law-scene" viewBox="0 0 300 150" aria-hidden="true" focusable="false">
    <template v-for="(part, index) in parts" :key="index">
      <circle v-if="part.kind === 'dot'" :cx="part.x" :cy="part.y" :r="part.r" :class="`law-shape-${part.tone}`" />
      <rect v-else-if="part.kind === 'box'" :x="part.x" :y="part.y" :width="part.width" :height="part.height" :rx="part.r" :class="`law-shape-${part.tone}`" />
      <line v-else-if="part.kind === 'line'" :x1="part.x1" :y1="part.y1" :x2="part.x2" :y2="part.y2" :class="`law-line-${part.tone}`" />
      <path v-else-if="part.kind === 'path'" :d="part.d" :class="part.tone === 'folder' ? 'law-shape-soft' : `law-line-${part.tone}`" />
      <text v-else :x="part.x" :y="part.y" :text-anchor="part.align" dominant-baseline="central" :class="[`law-text-${part.tone}`, `law-text-${part.size}`]">{{ part.words }}</text>
    </template>
  </svg>
</template>

<script setup>
/** The small picture of a law, from the shapes in its `scene` (data/laws/draw.js). Decorative: the law's `see` line says what it shows, so keep it beside the picture. */
defineProps({
  parts: { type: Array, required: true },
});
</script>

<style scoped>
.law-scene {
  @apply block w-full h-full font-ui;
}
.law-shape-quiet {
  @apply fill-fill-strong;
}
.law-shape-plain {
  @apply fill-surface-raised;
  stroke: var(--tc-border-strong);
}
.law-shape-soft {
  @apply fill-accent-subtle stroke-accent-border;
}
.law-shape-accent {
  @apply fill-accent;
}
.law-shape-action {
  @apply fill-action;
}
.law-shape-alert {
  @apply fill-warning-solid;
}
.law-shape-outline {
  @apply fill-surface-raised stroke-accent-border;
}
[class^='law-line-'] {
  @apply fill-none stroke-2;
  stroke-linecap: round;
}
.law-line-quiet {
  stroke: var(--tc-border-strong);
}
.law-line-accent {
  @apply stroke-accent;
}
.law-line-alert {
  @apply stroke-warning-solid;
}
.law-text-ink {
  @apply fill-ink-strong;
}
.law-text-muted {
  @apply fill-ink-secondary;
}
.law-text-on-action {
  @apply fill-ink-on-action font-semibold;
}
/* Sizes are in the drawing's own units, so they grow and shrink with it */
.law-text-sm {
  font-size: 11px;
}
.law-text-md {
  font-size: 15px;
  font-weight: 600;
}
.law-text-lg {
  font-size: 20px;
  font-weight: 600;
}
</style>
