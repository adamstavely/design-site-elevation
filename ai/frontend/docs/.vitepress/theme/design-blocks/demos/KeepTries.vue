<template>
  <DocDemo :label="compare ? 'Two versions side by side. Yours: Permit is done. Suggested: Your permit is ready.' : 'Version 2 of 3 of a letter, with arrows to go back and forward. It says: Dear resident, your permit is ready.'">
    <div class="card md-example">
      <div v-if="compare" class="pair"><p><span>Yours</span>Permit is done.</p><p class="suggested"><span>Suggested</span>Your permit is ready.</p></div>
      <template v-else><p class="head"><strong>Version 2 of 3</strong><AppIcon name="chevron-left" /><AppIcon name="chevron-right" /></p><p>Dear resident, your permit is ready.</p></template>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** Two ways to keep every try: flip between versions, or see yours beside the AI's */
defineProps({ compare: { type: Boolean, default: false } });
</script>

<style scoped>
.card { width: 280px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; }
.head { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
.head strong { flex: 1; }
.head .app-icon { font-size: 16px; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.pair p { padding: 8px; border: 1px solid var(--app-border); border-radius: var(--app-radius-md); }
.pair span { display: block; font-size: 12px; color: var(--tc-text-secondary); }
.pair .suggested { border-color: var(--app-accent-border); background: var(--tc-accent-subtle); }
</style>
