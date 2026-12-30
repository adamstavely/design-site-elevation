<template>
  <DocDemo :plain="panel" :label="labels[at]">
    <div :class="{ panel }"><div class="list md-example">
      <p class="name">Permits</p>
      <template v-if="at === 'loading'"><p v-for="n in 3" :key="n" class="row"><i></i><i class="badge"></i></p></template>
      <template v-else-if="at === 'full'"><p v-for="[name, status, tone] in rows" :key="name" class="row"><span class="permit">{{ name }}</span><span class="md-badge" :class="`md-badge--${tone}`">{{ status }}</span></p></template>
      <div v-else-if="at === 'cards'" class="middle cards"><i></i><i></i></div>
      <div v-else class="middle"><SearchField v-if="at === 'search'" text="harbr" /><EmptyMessage v-bind="messages[at]" /></div>
    </div></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import EmptyMessage from './EmptyMessage.vue';
import SearchField from './SearchField.vue';

/** One list at a moment in its life: first, loading, full, search or problem. `cards` is loading with the wrong shapes. `panel` puts the grid behind it, for ::: story */
defineProps({ at: { type: String, required: true }, panel: { type: Boolean, default: false } });
const rows = [['Main Street café', 'Approved', 'success'], ['Harbor market', 'Waiting', 'warning'], ['Elm Street fair', 'Refused', 'danger']];
const messages = {
  first: { title: 'No permits yet', text: 'They show up here when you apply.', action: 'Apply for a permit' },
  search: { title: 'Nothing matches “harbr”', action: 'Clear search', quiet: true },
  problem: { title: 'We couldn’t load your permits', text: 'They’re safe. This is our problem.', action: 'Try again' },
};
const labels = {
  first: 'A list called Permits, with a message in it: No permits yet. They show up here when you apply. Button: Apply for a permit.',
  loading: 'A list called Permits, with three rows of gray shapes: a long one for the name, and a short one for the status.',
  full: 'A list called Permits, with three rows. Main Street café: Approved. Harbor market: Waiting. Elm Street fair: Refused.',
  search: 'A list called Permits, with a search for harbr. A message: Nothing matches “harbr”. Button: Clear search.',
  problem: 'A list called Permits, with a message in it: We couldn’t load your permits. They’re safe. This is our problem. Button: Try again.',
  cards: 'A list called Permits, with two large gray boxes side by side.',
};
</script>

<style scoped>
.panel { padding: 16px; border: 1px solid var(--app-accent-border); border-radius: var(--app-radius-xl); background-color: var(--tc-accent-subtle); background-image: var(--md-grid); background-size: 24px 24px; }
.list { overflow: hidden; box-sizing: border-box; width: 300px; max-width: 100%; margin-inline: auto; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
.name { padding: 10px 14px; font-weight: 600; color: var(--tc-text-strong); }
.row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 38px; box-sizing: border-box; padding: 8px 14px; border-top: 1px solid var(--app-border); }
.permit { font-weight: 600; color: var(--tc-text-strong); }
i { display: block; width: 55%; height: 10px; border-radius: 5px; background: var(--tc-border-strong); }
.row:nth-child(2) i:first-child { width: 62%; }
.row:nth-child(3) i:first-child { width: 48%; }
.row .badge { width: 64px; height: 16px; }
.middle { display: grid; grid-template-columns: minmax(0, 1fr); gap: 12px; padding: 18px 14px; border-top: 1px solid var(--app-border); }
.cards { grid-template-columns: 1fr 1fr; gap: 10px; padding: 12px 14px; }
.cards i { width: auto; height: 42px; }
</style>
