<template>
  <DocDemo label="A page about planning a site visit, with a number on each part that helps people find their way.">
    <div class="screen">
      <div class="bar">
        <strong>Field office</strong><DocPin n="1" />
        <span class="links"><span class="current">Reports</span><span>Visits</span><span>People</span></span>
        <span class="search"><AppIcon name="search" />Search</span><DocPin n="2" />
      </div>
      <div class="body">
        <div class="menu"><span>Reports</span><span class="on">Site visits</span><span>People</span><span>Settings</span><DocPin n="4" /></div>
        <div class="main">
          <p class="crumbs">Home › Reports › Site visits <DocPin n="3" /></p>
          <p class="title">Plan a site visit <DocPin n="5" /></p>
          <p class="lead">Book at least five days ahead. You need a host and a reason.</p>
          <i></i><i class="short"></i>
          <strong>Who can host</strong><i></i>
        </div>
        <div class="toc"><p>On this page <DocPin n="6" /></p><span class="here">Before you go</span><span>Who can host</span></div>
      </div>
      <div class="foot">Help: ask the visits team <DocPin n="7" /></div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.screen { border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
.main .md-pin, .toc .md-pin, .foot .md-pin { margin-left: 6px; }
.search .app-icon { font-size: 13px; }
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 12px 16px; border-bottom: 1px solid var(--app-border); }
.links { display: flex; gap: 14px; color: var(--tc-text-secondary); }
.current { font-weight: 600; color: var(--tc-accent-text); }
.search { display: flex; align-items: center; gap: 6px; margin-left: auto; padding: 3px 12px; border: 1px solid var(--tc-border-control); border-radius: var(--tc-radius-full); color: var(--tc-text-secondary); }
.body { display: grid; grid-template-columns: 116px minmax(0, 1fr) 128px; gap: 18px; padding: 16px; }
.menu { display: grid; align-content: start; gap: 2px; color: var(--tc-text-secondary); }
.menu span:not(.md-pin) { padding: 6px 10px; border-radius: var(--app-radius-md); }
.menu .on { background: var(--tc-accent-subtle); font-weight: 600; color: var(--tc-accent-text); }
.menu .md-pin { margin: 6px 10px; }
.crumbs { font-size: 12px; color: var(--tc-text-secondary); }
.title { margin-top: 8px; font-size: 19px; line-height: 26px; font-weight: 600; letter-spacing: -0.02em; color: var(--tc-text-strong); }
.lead { margin: 4px 0 12px; color: var(--tc-text-secondary); }
i { display: block; height: 6px; margin: 6px 0; border-radius: 3px; background: var(--tc-fill-strong); }
.short { width: 80%; margin-bottom: 14px; }
.toc { font-size: 12px; }
.toc p { margin-bottom: 6px; color: var(--tc-text-secondary); }
.toc span:not(.md-pin) { display: block; padding: 3px 8px; border-left: 2px solid var(--app-border); }
.toc .here { border-color: var(--tc-accent); font-weight: 600; color: var(--tc-accent-text); }
.foot { padding: 10px 16px; border-top: 1px solid var(--app-border); color: var(--tc-text-secondary); }
@media (max-width: 767px) { .body { grid-template-columns: 1fr; } .search { margin-left: 0; } }
</style>
