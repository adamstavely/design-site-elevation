<template>
  <ul class="list">
    <li v-for="[name, days] in ROWS" :key="name" class="list-row"><span>{{ name }}</span><span>{{ days }} days</span></li>
  </ul>
</template>

<script setup>
/** The drawn list behind the charts: the three permits that have waited longest */
const ROWS = [
  ['Deck, 14 Quay St', 19],
  ['Fence, 8 Mill Ln', 16],
  ['Sign, 2 Pier Rd', 15],
];
</script>

<style scoped>
.list {
  @apply text-xs;
}
.list-row {
  @apply flex justify-between gap-3 border-t border-line py-1.5;
}
</style>
