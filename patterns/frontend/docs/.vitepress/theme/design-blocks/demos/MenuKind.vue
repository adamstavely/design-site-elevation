<template>
  <DocDemo :label="kinds[kind]">
    <div class="site">
      <div v-if="kind === 'side'" class="columns"><div class="menu"><span class="on">Applications</span><span>Inspections</span><span>Reports</span><span>Settings</span></div><p class="page">Page</p></div>
      <template v-else-if="kind === 'top'"><p class="bar"><strong>City</strong><span class="here">Permits</span><span>Pay</span><span>Report</span></p><p class="page">Page</p></template>
      <template v-else><div class="trail"><p class="crumbs"><span>Home</span><AppIcon name="chevron-right" /><span>Permits</span><AppIcon name="chevron-right" /><strong>Food trucks</strong></p><strong class="title">Food trucks</strong></div><p class="page low">Page</p></template>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** One menu on a small page: side, top or crumbs */
defineProps({ kind: { type: String, required: true } });
const kinds = {
  side: 'A menu down the left of a page: Applications, which is marked, Inspections, Reports and Settings.',
  top: 'A menu across the top of a page: Permits, which is marked, Pay and Report.',
  crumbs: 'Breadcrumbs above a page’s title: Home, Permits, Food trucks.',
};
</script>

<style scoped>
.site { width: 100%; max-width: 300px; margin: 0 auto; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.columns { display: grid; grid-template-columns: 120px minmax(0, 1fr); }
.menu { display: grid; align-content: start; gap: 2px; padding: 10px; border-right: 1px solid var(--app-border); color: var(--tc-text-secondary); }
.menu span { padding: 6px 10px; border-radius: var(--app-radius-md); }
.menu .on { background: var(--tc-accent-subtle); font-weight: 600; color: var(--tc-accent-text); }
.bar { display: flex; flex-wrap: wrap; gap: 4px 12px; padding: 10px 14px; border-bottom: 1px solid var(--app-border); color: var(--tc-text-secondary); }
.here { box-shadow: 0 2px 0 var(--tc-accent); font-weight: 600; color: var(--tc-accent-text); }
.page { display: grid; place-items: center; min-height: 80px; margin: 14px; border-radius: var(--app-radius-md); background: var(--tc-fill-default); font-size: 12px; color: var(--tc-text-secondary); }
.trail { display: grid; gap: 10px; padding: 14px 14px 0; }
.crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 7px; font-size: 12px; }
.crumbs span:not(.md-pin) { color: var(--app-link); text-decoration: underline; text-underline-offset: 2px; }
.crumbs .app-icon { font-size: 12px; color: var(--tc-text-secondary); }
.title { font-size: 16px; }
.low { min-height: 60px; margin-top: 10px; }
</style>
