<template>
  <DocDemo label="A permits app. A bar across the top, a menu at the left, and a page called Main Street café with text, an Approve button, and a summary at the right.">
    <div class="frame">
      <div class="bar"><strong>Permits</strong><DocPin n="1" /><AppIcon name="bell" /></div>
      <div class="body">
        <div class="menu"><span class="on">Applications</span><span>Inspections</span><span>Reports</span><DocPin n="2" /></div>
        <div class="page">
          <p class="title">Main Street café <DocPin n="3" /></p>
          <div class="columns">
            <div class="main"><i></i><i></i><i></i><i class="short"></i><p><UiButton size="sm" variant="primary">Approve</UiButton> <DocPin n="4" /></p></div>
            <div class="side"><p><strong>Summary</strong> <DocPin n="5" /></p><i></i><i class="short"></i><i></i></div>
          </div>
        </div>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.frame { max-width: 620px; margin: 0 auto; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.bar { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border-bottom: 1px solid var(--app-border); color: var(--tc-text-secondary); }
.bar .app-icon { margin-left: auto; font-size: 16px; }
.body { display: grid; grid-template-columns: 130px minmax(0, 1fr); min-height: 250px; }
.menu { display: flex; flex-direction: column; gap: 2px; padding: 10px; border-right: 1px solid var(--app-border); color: var(--tc-text-secondary); }
.menu span:not(.md-pin) { padding: 6px 10px; border-radius: var(--app-radius-md); }
.menu .on { background: var(--tc-accent-subtle); font-weight: 600; color: var(--tc-accent-text); }
.menu .md-pin { margin: auto 4px 2px; }
.page { padding: 16px 18px; }
.title { margin-bottom: 12px; font-size: 17px; font-weight: 600; color: var(--tc-text-strong); }
.columns { display: grid; grid-template-columns: 2fr 1fr; gap: 16px; }
.main, .side { display: grid; align-content: start; gap: 9px; }
.side { padding: 12px; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); background: var(--tc-surface-sunken); }
i { display: block; height: 8px; border-radius: 4px; background: var(--tc-border-strong); }
.short { width: 60%; }
@media (max-width: 640px) { .body, .columns { grid-template-columns: minmax(0, 1fr); } .menu { border-right: 0; border-bottom: 1px solid var(--app-border); } .menu .md-pin { margin: 6px 10px; } }
</style>
