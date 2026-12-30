<template>
  <DocDemo :label="label">
    <div class="app">
      <div class="top"><AppIcon :name="icon" /><strong>{{ title }}</strong><slot name="top" /><span class="end"><slot name="end" /></span></div>
      <div class="body"><slot /></div>
    </div>
    <slot name="after" />
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** The frame of a small app: a title bar, and whatever is on its screen. `end` goes at the right of the bar, `after` below the app. */
defineProps({ label: { type: String, required: true }, title: { type: String, required: true }, icon: { type: String, default: 'sparkles' } });
</script>

<style scoped>
.app { max-width: 600px; margin: 0 auto; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); }
.top { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; min-height: 52px; padding: 10px 18px; border-bottom: 1px solid var(--app-border); color: var(--tc-text-strong); }
.top > .app-icon { font-size: 17px; }
.end { display: flex; align-items: center; gap: 10px; margin-left: auto; }
.body { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 18px; }
</style>
