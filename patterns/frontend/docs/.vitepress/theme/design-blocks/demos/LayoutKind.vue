<template>
  <DocDemo :label="kinds[kind]"><div class="page md-example" :class="kind"><i v-for="n in parts[kind]" :key="n"></i></div></DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** A page layout drawn as blocks: one, side, split, cards or dash */
defineProps({ kind: { type: String, required: true } });
const parts = { one: 1, side: 2, split: 2, cards: 6, dash: 5 };
const kinds = {
  one: 'One column in the middle of the page.',
  side: 'A wide main column with a narrow one at the right.',
  split: 'A narrow list at the left, and a wide area beside it.',
  cards: 'Six cards of the same size, three across.',
  dash: 'Three small blocks in a row, with a wide block and a small one under them.',
};
</script>

<style scoped>
.page { display: grid; gap: 7px; width: 200px; height: 124px; box-sizing: border-box; padding: 10px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
i { border-radius: 4px; background: var(--tc-accent-highlight); }
.one i { width: 52%; margin: 0 auto; }
.side { grid-template-columns: 2.4fr 1fr; }
.split { grid-template-columns: 1fr 2fr; }
.side i:last-child, .split i:first-child { background: var(--tc-fill-default); }
.cards, .dash { grid-template-columns: repeat(3, 1fr); }
.dash { grid-template-rows: 1fr 2fr; }
.dash i:nth-child(4) { grid-column: span 2; }
</style>
