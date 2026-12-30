<template>
  <section class="key" aria-labelledby="key-title">
    <h2 id="key-title" class="key-title"><AppIcon name="lightbulb" class="text-base" />Key points</h2>
    <ul class="key-list"><li v-for="point in points" :key="point">{{ point }}</li></ul>
  </section>
</template>

<script setup>
import AppIcon from './AppIcon.vue';

/** The two to four things to remember from a guide, in a card straight after its hero */
defineProps({
  points: { type: Array, required: true },
});
</script>

<style scoped>
.key {
  @apply mt-7 rounded-card border border-line bg-surface-raised p-5;
}
.key-title {
  @apply flex items-center gap-2 mb-2 text-md font-semibold text-ink-strong;
}
.key-list {
  @apply flex flex-col gap-1.5 pl-4 list-disc text-base text-ink-strong marker:text-accent;
}
</style>
