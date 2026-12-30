<template>
  <div class="box" :class="[`box-${size}`, { 'box-first': first }]">{{ label }}</div>
</template>

<script setup>
/** A box in a quick sketch of a screen. The ones people should see first are blue. */
defineProps({
  label: { type: String, default: '' },
  first: { type: Boolean, default: false },
  size: { type: String, default: 'md', validator: (v) => ['xs', 'sm', 'md', 'lg'].includes(v) },
});
</script>

<style scoped>
.box {
  @apply grid min-w-0 place-items-center rounded-control border border-dashed border-line-control bg-surface-raised px-1 text-center text-xs text-ink;
}
.box-first {
  @apply border-accent bg-accent-subtle;
}
.box-xs {
  @apply h-5;
}
.box-sm {
  @apply h-8;
}
.box-md {
  @apply h-11;
}
.box-lg {
  @apply h-16;
}
</style>
