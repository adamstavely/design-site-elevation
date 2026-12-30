<template>
  <DocDemo label="One row of a list. An icon, then the name, Main Street café, as a link. Under it: Café, due May 4. At the right, its status: Approved.">
    <div class="item"><span class="md-tile"><AppIcon name="coffee" /></span><div><p><strong class="name">Main Street café</strong> <DocPin n="1" /></p><p class="details">Café · Due May 4 <DocPin n="2" /></p></div><span class="md-badge md-badge--success">Approved</span><DocPin n="3" /></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.item { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; max-width: 480px; box-sizing: border-box; margin: 0 auto; padding: 13px 16px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
.item > div { flex: 1 1 170px; }
.item .name { font-weight: 600; color: var(--app-link); }
.details { margin-top: 4px; font-size: 12px; color: var(--tc-text-secondary); }
.md-tile .app-icon { font-size: 18px; }
</style>
