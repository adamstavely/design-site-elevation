<template>
  <DocDemo label="Insert and F6, pressed together, open a list of the page’s headings: Spacing, level 1, and Our scale, level 2." plain>
    <div class="command">
      <p class="part"><span class="key main">Insert</span><DocPin n="1" /></p>
      <span class="sign">+</span>
      <p class="part"><span class="key">F6</span><DocPin n="2" /></p>
      <AppIcon name="arrow-right" class="sign" />
      <div class="part"><div class="list"><strong>Headings</strong><span>Spacing : 1</span><span class="inside">Our scale : 2</span></div><DocPin n="3" /></div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.command { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 14px 18px; }
.part { display: grid; justify-items: center; gap: 10px; }
.key { display: grid; place-items: center; min-width: 74px; height: 56px; box-sizing: border-box; padding: 0 14px; border: 1px solid var(--tc-border-strong); border-bottom-width: 4px; border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 15px; font-weight: 600; color: var(--tc-text-strong); }
.main { min-width: 110px; border-color: var(--app-accent-border); background: var(--tc-accent-subtle); }
.sign { margin-bottom: 32px; font-size: 20px; color: var(--tc-text-secondary); }
.list { display: grid; width: 190px; box-sizing: border-box; padding: 10px 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); font-size: 13px; line-height: 20px; color: var(--tc-text-secondary); }
strong { font-weight: 600; color: var(--tc-text-strong); }
.inside { padding-left: 10px; }
</style>
