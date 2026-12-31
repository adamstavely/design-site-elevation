<template>
  <DocDemo label="A list called Trash, with a fence permit in it. It says: Gone for good in 29 days. A link says Put back.">
    <div class="card md-example"><strong>Trash</strong><p class="row"><span>Fence permit<small>Gone for good in 29 days</small></span><span class="link">Put back</span></p></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
</script>

<style scoped>
.card { width: 240px; max-width: 100%; box-sizing: border-box; padding: 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.row { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 8px; }
small { display: block; font-size: 12px; color: var(--tc-text-secondary); }
.link { flex-shrink: 0; font-weight: 600; color: var(--app-link); text-decoration: underline; text-underline-offset: 3px; }
</style>
