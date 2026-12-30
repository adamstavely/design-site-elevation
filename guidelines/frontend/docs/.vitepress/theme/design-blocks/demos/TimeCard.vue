<template>
  <DocDemo label="A site visit card with four kinds of time: when it happens, when the report is due, when it was saved, and how long is left to do.">
    <div class="card">
      <p class="head"><strong>Site visit 12</strong><span class="md-badge md-badge--warning">Due soon</span></p>
      <p><AppIcon name="calendar" /><span>Friday, May 1, 9:00 AM to 11:00 AM ET</span><DocPin n="1" /></p>
      <p><AppIcon name="clock" /><span>Report due Monday, May 4, at 5:00 PM ET</span><DocPin n="2" /></p>
      <div class="foot"><p>Saved 5 minutes ago <DocPin n="3" /></p><p>About 10 minutes left to do <DocPin n="4" /></p></div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.card { max-width: 480px; margin: 0 auto; padding: 18px; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-md); }
p { display: flex; align-items: center; gap: 10px; }
.card > p + p { margin-top: 8px; }
.head strong { flex: 1; font-size: 16px; color: var(--tc-text-strong); }
.app-icon { flex-shrink: 0; font-size: 16px; color: var(--tc-text-secondary); }
.foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px 16px; margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--app-border); font-size: 13px; color: var(--tc-text-secondary); }
</style>
