<template>
  <DocDemo label="A report called Permit helper, test 7, marked Not ready. Everyday questions: 48 of 50, met. Hard ones: 17 of 20, met. No answer exists: 9 of 10, met. Tricks: 8 of 10, missed. A note says: Two tricks worked. Fix them, then run every test again. A button says See both.">
    <PictureFrame size="large">
      <div class="report">
        <p class="top"><strong>Permit helper, test 7 <DocPin n="1" /></strong><span class="md-badge md-badge--danger">Not ready</span><DocPin n="2" /></p>
        <p v-for="row in rows" :key="row.kind" class="row"><span>{{ row.kind }}</span><span class="score">{{ row.score }}</span><span class="result" :class="{ missed: row.missed }"><AppIcon :name="row.missed ? 'x' : 'check'" />{{ row.missed ? 'Missed' : 'Met' }}</span><span class="slot"><DocPin v-if="row.missed" n="3" /></span></p>
        <p class="next"><span>Two tricks worked. Fix them, then run every test again <DocPin n="4" /></span><UiButton size="sm">See both</UiButton></p>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';

const rows = [
  { kind: 'Everyday questions', score: '48 of 50' },
  { kind: 'Hard ones', score: '17 of 20' },
  { kind: 'No answer exists', score: '9 of 10' },
  { kind: 'Tricks', score: '8 of 10', missed: true },
];
</script>

<style scoped>
.report { font-size: 13px; }
p { display: flex; align-items: center; gap: 12px; padding: 9px 14px; }
p + p { border-top: 1px solid var(--app-border); }
p > :first-child { flex: 1; }
strong { font-size: 14px; font-weight: 600; color: var(--tc-text-strong); }
.score { font-variant-numeric: tabular-nums; }
.result { display: flex; align-items: center; gap: 5px; width: 74px; font-weight: 600; color: var(--tc-status-success-fg); }
.result .app-icon { font-size: 14px; }
.missed { color: var(--tc-status-danger-fg); }
.slot { width: 22px; }
.next { background: var(--tc-surface-sunken); color: var(--tc-text-secondary); }
@media (max-width: 640px) { p { flex-wrap: wrap; gap: 6px 12px; } .top strong, .next > :first-child, .row > :first-child { flex-basis: 100%; } }
</style>
