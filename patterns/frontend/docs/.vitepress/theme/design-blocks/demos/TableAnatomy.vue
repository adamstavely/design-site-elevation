<template>
  <DocDemo label="A table called Permits waiting, with a search field. Its columns are name, type, due, fee and status. It’s sorted by due date. Fees are lined up on the right, and each status is a word in color. Below: 1 to 3 of 48, with Back and Next.">
    <div class="sheet">
      <div class="top"><strong>Permits waiting</strong><DocPin n="1" /><span class="search"><AppIcon name="search" />Find a permit</span><DocPin n="2" /></div>
      <div class="scroll">
        <div class="row head"><span>Name</span><span>Type</span><span>Due ↑ <DocPin n="3" /></span><span class="fee">Fee <DocPin n="4" /></span><span>Status <DocPin n="5" /></span></div>
        <div v-for="p in permits" :key="p.name" class="row"><span class="name">{{ p.name }}</span><span>{{ p.type }}</span><span>{{ p.due }}</span><span class="fee">{{ p.fee }}</span><span><span class="md-badge" :class="`md-badge--${p.tone}`">{{ p.status }}</span></span></div>
      </div>
      <div class="foot"><span>1 to 3 of 48</span><DocPin n="6" /><span class="pages"><UiButton size="sm">Back</UiButton><UiButton size="sm">Next</UiButton></span></div>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';

const permits = [
  { name: 'Main Street café', type: 'Café', due: 'May 4', fee: '$420', status: 'Approved', tone: 'success' },
  { name: 'Harbor market', type: 'Market', due: 'May 6', fee: '$1,150', status: 'Waiting', tone: 'warning' },
  { name: 'Elm Street fair', type: 'Event', due: 'May 9', fee: '$85', status: 'Refused', tone: 'danger' },
];
</script>

<style scoped>
.sheet { max-width: 620px; margin: 0 auto; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
.top, .foot { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 12px 14px; }
strong { font-size: 15px; font-weight: 600; color: var(--tc-text-strong); }
.search { display: flex; align-items: center; gap: 7px; width: 170px; height: 30px; box-sizing: border-box; margin-left: auto; padding: 0 10px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); color: var(--tc-text-secondary); }
.search .app-icon { font-size: 14px; }
.scroll { overflow: hidden; border-block: 1px solid var(--app-border); }
.row { display: grid; grid-template-columns: 1.6fr 0.9fr 1fr 0.9fr 1.1fr; align-items: center; min-width: 560px; }
.row + .row { border-top: 1px solid var(--app-border); }
.row > span { padding: 9px 12px; }
.head { background: var(--tc-surface-sunken); font-size: 12px; font-weight: 600; color: var(--tc-text-secondary); }
.fee { text-align: right; font-variant-numeric: tabular-nums; }
.name { font-weight: 600; color: var(--app-link); }
.foot { padding-block: 10px; color: var(--tc-text-secondary); }
.pages { display: flex; gap: 8px; margin-left: auto; }
@media (max-width: 767px) { .search { margin-left: 0; } .row { min-width: 0; grid-template-columns: 1fr 1fr; padding: 6px 0; } .row > span { padding: 4px 12px; } .fee { text-align: left; } }
</style>
