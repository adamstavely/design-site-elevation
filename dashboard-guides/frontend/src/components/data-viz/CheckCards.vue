<template>
  <div class="cards">
    <div v-for="card in cards" :key="card.title" class="card">
      <h3 class="card-title">{{ card.title }}</h3>
      <CheckLines :items="card.items" />
    </div>
  </div>
</template>

<script setup>
import CheckLines from './CheckLines.vue';

/** Titled cards of things to do, two to a row. An odd last card fills its row. Each { title, items }. */
defineProps({
  cards: { type: Array, required: true },
});
</script>

<style scoped>
.cards {
  @apply grid sm:grid-cols-2 gap-4;
}
.card {
  @apply min-w-0 rounded-card border border-line bg-surface-raised px-5 py-4;
}
.card:last-child:nth-child(odd) {
  @apply sm:col-span-2;
}
.card:last-child:nth-child(odd) :deep(.checks) {
  @apply sm:flex sm:flex-wrap sm:justify-between;
}
.card-title {
  @apply mb-2.5 text-md font-semibold text-ink-strong;
}
</style>
