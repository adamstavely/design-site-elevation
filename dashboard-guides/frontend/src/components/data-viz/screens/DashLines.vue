<template>
  <span class="lines"><span v-for="(width, index) in widths" :key="index" class="line" :class="WIDTHS[width]" /></span>
</template>

<script setup>
/** Lines standing in for writing */
const WIDTHS = { full: 'w-full', long: 'w-11/12', medium: 'w-3/4', short: 'w-1/2' };

defineProps({
  widths: { type: Array, default: () => ['full', 'long', 'medium'] },
});
</script>

<style scoped>
.lines {
  @apply grid gap-2;
}
.line {
  @apply block h-2 rounded-pill bg-fill-strong;
}
</style>
