<template>
  <DocDemo label="A card. A picture of a shop at the top, then the title, Harbor market, and one line: Fresh food every Saturday, down by the pier.">
    <div class="card"><div class="art"><DocPin n="1" /><AppIcon name="store" /></div><div class="words"><strong>Harbor market</strong> <DocPin n="2" /><p class="line">Fresh food every Saturday, down by the pier. <DocPin n="3" /></p></div></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.card { max-width: 250px; margin: 0 auto; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); box-shadow: var(--app-shadow-lg); font-size: 13px; }
.art { position: relative; display: grid; place-items: center; height: 80px; background: var(--tc-accent-highlight); font-size: 28px; color: var(--tc-accent-text); }
.art .app-icon { font-size: 28px; }
.art .md-pin { position: absolute; top: 10px; left: 10px; }
.words { padding: 14px 16px; }
strong { font-size: 15px; font-weight: 600; color: var(--tc-text-strong); }
.words .line { margin-top: 3px; color: var(--tc-text-secondary); }
</style>
