<template>
  <div class="device" :class="`device-${kind}`"><slot /></div>
</template>

<script setup>
/** The edge of a drawn screen: a tablet, a laptop or a screen on a wall */
defineProps({
  kind: { type: String, default: 'tablet', validator: (v) => ['tablet', 'laptop', 'wall'].includes(v) },
});
</script>

<style scoped>
.device {
  @apply min-w-0 w-full border-solid border-ink-strong bg-surface-raised text-ink;
}
.device-tablet {
  @apply rounded-card border-8 p-3;
}
.device-laptop {
  @apply rounded-tile border-4 p-2;
}
.device-wall {
  @apply rounded-tile border-8 p-3.5;
}
</style>
