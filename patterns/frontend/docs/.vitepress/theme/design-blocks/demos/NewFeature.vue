<template>
  <DocDemo :label="labels[kind]">
    <div class="new md-example">
      <div v-if="kind === 'badge'" class="sheet menu"><p>Permits</p><p>Reports<span class="md-badge md-badge--accent">New</span></p><p>Settings</p></div>
      <AlertBox v-else-if="kind === 'note'" class="note" title="Export has moved" text="It’s now under Share." close />
      <div v-else-if="kind === 'list'" class="sheet list"><strong>What’s new</strong><p v-for="[date, text] in news" :key="date"><span>{{ date }}</span>{{ text }}</p></div>
      <PointerBox v-else-if="kind === 'tour'" step title="Welcome to the tour!" text="Step 1 of 5" action="Next" />
      <template v-else><UiButton v-if="kind === 'pointer-on'" size="sm" class="owner">Owner</UiButton><PointerBox title="See only your permits" text="Pick your name to hide everyone else’s." /></template>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import AlertBox from './AlertBox.vue';
import DocDemo from './DocDemo.vue';
import PointerBox from './PointerBox.vue';

/** A way to say something is new: badge, note, pointer, pointer-on (with the button it points at), list, or tour (what not to do) */
defineProps({ kind: { type: String, required: true } });
const news = [['May 4', 'See only your permits'], ['April 12', 'Export to a spreadsheet']];
const pointer = 'A small box: See only your permits. Pick your name to hide everyone else’s. Buttons: Try it, Not now, and close.';
const labels = {
  badge: 'A menu with three items: Permits, Reports and Settings. Reports has a badge that says New.',
  note: 'A note on the page: Export has moved. It’s now under Share.',
  pointer,
  'pointer-on': `A button, Owner, with a box pointing at it. ${pointer}`,
  list: 'A list of what’s new. May 4: See only your permits. April 12: Export to a spreadsheet.',
  tour: 'A small box: Welcome to the tour! Step 1 of 5. Button: Next.',
};
</script>

<style scoped>
.new { display: grid; grid-template-columns: minmax(0, auto); justify-items: start; gap: 12px; max-width: 100%; font-size: 13px; }
.sheet { box-sizing: border-box; max-width: 100%; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); text-align: left; }
.menu { width: 170px; padding: 8px; }
.menu p { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 10px; }
.new > .note { width: 270px; max-width: 100%; }
.list { width: 230px; padding: 12px 14px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.list p { margin-top: 8px; padding-top: 7px; border-top: 1px solid var(--app-border); }
.list span { display: block; font-size: 11px; color: var(--tc-text-secondary); }
</style>
