<template>
  <div class="permits">
    <div v-for="permit in permits.slice(0, count)" :key="permit.name" class="permit"><p class="words"><span class="name">{{ permit.name }}</span><span class="filed">{{ permit.filed }}</span></p><span class="md-badge md-badge--accent">Open</span></div>
  </div>
</template>

<script setup>
/** Permits found by a search, one a row */
defineProps({ count: { type: Number, default: 3 } });
const permits = [
  { name: 'Deck permit, 12 Example St', filed: 'Filed May 2' },
  { name: 'Deck repair, 40 Sample Ave', filed: 'Filed April 18' },
  { name: 'Deck and stairs, 7 Test Rd', filed: 'Filed March 9' },
];
</script>

<style scoped>
.permits { font-size: 13px; text-align: left; }
.permit { display: flex; align-items: center; gap: 10px; padding: 10px 0; }
.permit + .permit { border-top: 1px solid var(--app-border); }
.words { display: grid; flex: 1; min-width: 0; }
.name { font-weight: 600; color: var(--app-link); }
.filed { font-size: 12px; color: var(--tc-text-secondary); }
</style>
