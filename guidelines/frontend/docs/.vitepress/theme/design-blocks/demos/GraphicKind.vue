<template>
  <DocDemo :label="kinds[kind]">
    <div class="art" :class="kind">
      <b v-if="kind === 'banner'">Open house, May 4</b>
      <template v-else-if="kind === 'logo'"><AppIcon name="shapes" /><b>Agency</b></template>
      <svg v-else-if="kind === 'chart'" viewBox="0 0 120 80"><rect x="4" y="44" width="22" height="36" rx="3" /><rect x="34" y="24" width="22" height="56" rx="3" /><rect x="64" y="34" width="22" height="46" rx="3" /><rect x="94" y="10" width="22" height="70" rx="3" /></svg>
      <div v-else-if="kind === 'screenshot'" class="sheet"><i class="head"></i><i></i><i class="short"></i></div>
      <div v-else-if="kind === 'scan'" class="sheet paper"><i></i><i></i><i></i><i class="short"></i></div>
      <b v-else>“It took me two minutes.”</b>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** Six pictures that have, or could have, words in them */
defineProps({ kind: { type: String, required: true } });
const kinds = {
  banner: 'A banner: Open house, May 4.',
  logo: 'The Agency logo.',
  chart: 'A bar chart.',
  screenshot: 'A screenshot of an interface.',
  scan: 'A scanned page.',
  quote: 'A quote: It took me two minutes.',
};
</script>

<style scoped>
.art { display: flex; align-items: center; justify-content: center; gap: 8px; height: 132px; width: 100%; padding: 16px; text-align: center; color: var(--tc-text-strong); }
b { font-weight: 600; }
.banner { background: linear-gradient(135deg, var(--tc-accent-subtle), var(--tc-accent-highlight)); }
.banner b { padding: 4px 12px; border-radius: var(--app-radius-md); background: var(--tc-surface-raised); }
.logo { font-size: 20px; color: var(--tc-accent-text); }
.logo .app-icon { font-size: 26px; }
.chart svg { height: 88px; }
rect { fill: var(--tc-accent); }
.sheet { width: 150px; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); }
.paper { width: 82px; padding: 10px; border-radius: 0; transform: rotate(-3deg); }
i { display: block; height: 5px; margin: 6px 0; border-radius: 3px; background: var(--tc-fill-strong); }
.head { width: 60%; height: 8px; background: var(--tc-text-muted); }
.short { width: 70%; }
</style>
