<template>
  <DocDemo label="A city website’s Food trucks page. A Skip to main content link is at the very top. Under it are the top menu with Permits marked, a side menu with Food trucks marked, breadcrumbs reading Home, Permits, Food trucks, and the page title.">
    <div class="site">
      <p class="skip">Skip to main content <DocPin n="1" /></p>
      <div class="bar"><strong>City of Rivers</strong><span class="here">Permits</span><span>Pay</span><span>Report</span><DocPin n="2" /></div>
      <div class="body">
        <div class="menu"><span class="on">Food trucks</span><span>Street events</span><span>Building</span><span>Signs</span><DocPin n="3" /></div>
        <div class="page"><p class="crumbs"><span>Home</span><AppIcon name="chevron-right" /><span>Permits</span><AppIcon name="chevron-right" /><strong>Food trucks</strong> <DocPin n="4" /></p><p class="title">Food trucks <DocPin n="5" /></p><i></i><i></i><i class="short"></i></div>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.site { max-width: 620px; margin: 0 auto; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.skip { display: flex; align-items: center; gap: 8px; padding: 7px 14px; background: var(--app-action); color: var(--app-text-on-action); }
.skip .md-pin { background: var(--app-text-on-action); color: var(--app-action); }
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; padding: 10px 14px; border-bottom: 1px solid var(--app-border); color: var(--tc-text-secondary); }
.bar strong { margin-right: 10px; }
.here { box-shadow: 0 2px 0 var(--tc-accent); font-weight: 600; color: var(--tc-accent-text); }
.body { display: grid; grid-template-columns: 150px minmax(0, 1fr); min-height: 210px; }
.menu { display: flex; flex-direction: column; gap: 2px; padding: 10px; border-right: 1px solid var(--app-border); color: var(--tc-text-secondary); }
.menu span:not(.md-pin) { padding: 6px 10px; border-radius: var(--app-radius-md); }
.menu .on { background: var(--tc-accent-subtle); font-weight: 600; color: var(--tc-accent-text); }
.menu .md-pin { margin: auto 4px 4px; }
.page { display: grid; align-content: start; gap: 11px; padding: 16px 18px; }
.crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 7px; font-size: 12px; }
.crumbs span:not(.md-pin) { color: var(--app-link); text-decoration: underline; text-underline-offset: 2px; }
.crumbs .app-icon { font-size: 12px; color: var(--tc-text-secondary); }
.title { font-size: 19px; font-weight: 600; color: var(--tc-text-strong); }
i { display: block; height: 8px; border-radius: 4px; background: var(--tc-border-strong); }
.short { width: 60%; }
@media (max-width: 640px) { .body { grid-template-columns: minmax(0, 1fr); } .menu { border-right: 0; border-bottom: 1px solid var(--app-border); } .menu .md-pin { margin: 6px 10px; } }
</style>
