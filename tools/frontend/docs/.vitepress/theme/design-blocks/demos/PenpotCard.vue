<template>
  <div class="card" :class="[size, { selected }]"><span class="picture"><AppIcon name="mountain" /></span><strong>Denver</strong><span>3 nights</span></div>
</template>

<script setup>
/** The small trip card that the Penpot pages design */
defineProps({
  /** large, medium or small */
  size: { type: String, default: 'large' },
  /** Outlined, as Penpot shows what's picked */
  selected: { type: Boolean, default: false },
});
</script>

<style scoped>
.card { display: grid; width: 150px; box-sizing: border-box; padding: 10px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 11px; line-height: 16px; text-align: left; color: var(--tc-text-secondary); }
.medium { width: 104px; }
.small { width: 88px; }
.selected { border-color: var(--tc-accent); }
.picture { display: grid; place-items: center; height: 44px; margin-bottom: 7px; border-radius: var(--app-radius-md); background: var(--tc-accent-subtle); color: var(--tc-accent-text); }
.picture .app-icon { font-size: 18px; }
strong { font-size: 12px; font-weight: 600; color: var(--tc-text-strong); }
</style>
