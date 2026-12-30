<template>
  <DocDemo label="Four AI helpers on one job: Plan the street party. 2 of 4 done, about 3 minutes left, with one Stop button. Rules checker is done: found 3 rules that matter. Date finder is done: May 4 is free. Form filler is working: filling in page 2 of 4. Sender needs you: it wants to send the form.">
    <PictureFrame>
      <div class="top"><div><p class="job">Plan the street party <DocPin n="1" /></p><p class="quiet">2 of 4 done, about 3 minutes left</p></div><UiButton size="sm"><AppIcon name="square" />Stop</UiButton><DocPin n="2" /></div>
      <div v-for="[icon, name, text, status, tone, pin] in team" :key="name" class="row"><span class="tile"><AppIcon :name="icon" /></span><div class="who"><p><strong>{{ name }}</strong> <DocPin v-if="pin === 3" n="3" /></p><p class="quiet">{{ text }} <DocPin v-if="pin === 4" n="4" /></p></div><span class="md-badge" :class="`md-badge--${tone}`">{{ status }}</span></div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';

const team = [
  ['book-open', 'Rules checker', 'Found 3 rules that matter', 'Done', 'success'],
  ['calendar', 'Date finder', 'May 4 is free', 'Done', 'success'],
  ['file-text', 'Form filler', 'Filling in page 2 of 4', 'Working', 'accent', 3],
  ['mail', 'Sender', 'Wants to send the form', 'Needs you', 'warning', 4],
];
</script>

<style scoped>
.top { display: flex; align-items: center; gap: 10px; padding: 13px 14px; }
.top > div { flex: 1; min-width: 0; }
.top .app-icon { margin-right: 6px; font-size: 12px; }
.job { font-size: 15px; font-weight: 600; color: var(--tc-text-strong); }
.quiet { font-size: 13px; color: var(--tc-text-secondary); }
.row { display: flex; align-items: flex-start; gap: 12px; padding: 11px 14px; border-top: 1px solid var(--app-border); }
.tile { display: grid; flex-shrink: 0; place-items: center; width: 32px; height: 32px; border-radius: 9px; background: var(--tc-fill-default); color: var(--tc-text-strong); }
.tile .app-icon { font-size: 16px; }
.who { flex: 1; min-width: 0; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.md-badge { flex-shrink: 0; }
</style>
