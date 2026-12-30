<template>
  <DocDemo label="A new report form, numbered in the order the Tab key visits it: skip link, two menu items, two fields, Save report, then Cancel. Save report shows the focus ring.">
    <div class="screen">
      <div class="bar">
        <strong>Field office</strong>
        <span class="stop"><DocPin n="2" />Reports</span><span class="stop"><DocPin n="3" />Visits</span>
        <span class="stop skip"><DocPin n="1" /><b>Skip to content</b></span>
      </div>
      <div class="body">
        <p class="title">New report</p>
        <div class="fields">
          <span class="stop"><DocPin n="4" /><span class="field">Title<em>Site visit 12</em></span></span>
          <span class="stop"><DocPin n="5" /><span class="field">Office<em>Denver</em></span></span>
        </div>
        <div class="actions">
          <span class="stop"><DocPin n="6" /><span class="ring"><UiButton variant="primary">Save report</UiButton></span></span>
          <span class="stop"><DocPin n="7" /><UiButton>Cancel</UiButton></span>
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
.screen { border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
.bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 24px; padding: 16px 20px; border-bottom: 1px solid var(--app-border); }
.stop { display: inline-flex; align-items: center; gap: 8px; }
.skip { margin-left: auto; }
.skip b { padding: 4px 10px; border: 1px dashed var(--tc-accent); border-radius: var(--app-radius-md); font-weight: 500; color: var(--tc-accent-text); }
.body { padding: 24px 28px; }
.title { font-size: 20px; line-height: 28px; font-weight: 600; color: var(--tc-text-strong); }
.fields { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px 32px; max-width: 560px; margin-top: 18px; }
.field { flex: 1; font-weight: 500; }
.field em { display: block; margin-top: 4px; padding: 7px 12px; border: 1px solid var(--tc-border-control); border-radius: var(--app-radius-field); font-style: normal; font-weight: 400; }
.fields .md-pin { margin-top: 22px; }
.actions { display: flex; flex-wrap: wrap; gap: 16px 32px; margin-top: 24px; }
.ring { display: inline-flex; border-radius: var(--app-radius-md); outline: 2px solid var(--tc-focus-ring); outline-offset: 2px; }
@media (max-width: 640px) { .skip { margin-left: 0; } .body { padding: 20px 16px; } }
</style>
