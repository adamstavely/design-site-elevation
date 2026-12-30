<template>
  <DocDemo :label="bad ? 'Two printed pages. Page 1 ends with the word Final on its own. Page 2 starts with the rest of that row: April 2, Passed.' : 'Two printed pages. Page 1 has two whole rows. Page 2 starts with the column names, then the row called Final.'">
    <div class="pages">
      <PaperSheet v-for="(rows, i) in bad ? cut : whole" :key="i">
        <div class="page">
          <p class="quiet">Page {{ i + 1 }}</p>
          <p v-for="[name, result, kind] in rows" :key="name" class="row" :class="kind"><span>{{ name }}</span><span>{{ result }}</span></p>
        </div>
      </PaperSheet>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import PaperSheet from './PaperSheet.vue';

/** Two printed pages, with a row kept whole. `bad` cuts it in half */
defineProps({ bad: { type: Boolean, default: false } });
const whole = [[['Footings', 'Passed'], ['Framing', 'Passed']], [['Inspection', 'Result', 'names'], ['Final', 'Passed']]];
const cut = [[['Footings', 'Passed'], ['Final', '', 'alone']], [['April 2', 'Passed']]];
</script>

<style scoped>
.pages { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; width: 330px; max-width: 100%; }
.page { min-height: 108px; box-sizing: border-box; padding: 12px; font-size: 12px; }
.quiet { color: var(--tc-text-secondary); }
.row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 8px; padding: 6px 0; border-bottom: 1px solid var(--tc-border-strong); }
.names { border-color: var(--tc-text-strong); font-weight: 600; }
.alone { border: 0; padding-top: 12px; font-weight: 600; }
</style>
