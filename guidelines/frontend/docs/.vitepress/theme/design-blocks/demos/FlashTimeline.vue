<template>
  <DocDemo plain :label="`${count} flashes in one second: ${ok ? 'within the limit' : 'too many'}.`">
    <div class="card" :class="{ bad: !ok }">
      <p class="head"><strong>{{ ok ? 'Three' : 'Six' }} flashes</strong><span><AppIcon :name="ok ? 'check' : 'x'" />{{ ok ? 'Within the limit' : 'Too many' }}</span></p>
      <svg viewBox="0 0 640 84"><rect width="640" height="84" rx="6" /><path :d="line" /></svg>
      <p class="scale"><span>0 seconds</span><span class="note">Bright, then dark again, counts as one flash</span><span>1 second</span></p>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

import { computed } from 'vue';

/** Brightness over one second. Three flashes is the most WCAG allows */
const props = defineProps({ count: { type: Number, required: true } });
const ok = computed(() => props.count <= 3);
const line = computed(() => {
  const step = 640 / props.count;
  const flashes = Array.from({ length: props.count }, (_, i) => `H${i * step + step / 2 - 20} V14 h40 V70`);
  return `M0 70 ${flashes.join(' ')} H640`;
});
</script>

<style scoped>
.card { padding: 18px 20px; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); }
p { display: flex; justify-content: space-between; gap: 12px; }
.head { margin-bottom: 12px; }
.head strong { color: var(--tc-text-strong); }
.head .app-icon { font-size: 15px; }
.head span { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; color: var(--tc-status-success-fg); }
.bad .head span { color: var(--tc-status-danger-fg); }
.card > svg { display: block; width: 100%; }
rect { fill: var(--tc-surface-sunken); }
path { fill: var(--tc-status-success-bg); stroke: var(--tc-status-success-fg); stroke-width: 2.5; }
.bad path { fill: var(--tc-status-danger-bg); stroke: var(--tc-status-danger-fg); }
.scale { margin-top: 6px; font-size: 12px; color: var(--tc-text-secondary); }
@media (max-width: 640px) { .note { display: none; } }
</style>
