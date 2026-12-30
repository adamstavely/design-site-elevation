<template>
  <DocDemo label="A bell icon enlarged on its 24 by 24 grid, then at three sizes: 14 pixels in small text, 16 in buttons and 20 on its own.">
    <div class="layout">
      <div class="big">
        <svg viewBox="0 0 24 24"><path v-for="n in 23" :key="n" :class="{ strong: n % 4 === 0 }" :d="`M${n} 0V24M0 ${n}H24`" /><rect x="1" y="1" width="22" height="22" /></svg>
        <AppIcon name="bell" class="bell" />
        <DocPin n="1" class="grid" /><DocPin n="2" class="stroke" /><DocPin n="3" class="edge" />
      </div>
      <div>
        <p><strong>Three sizes</strong> <DocPin n="4" /></p>
        <ul>
          <li><AppIcon name="bell" size="14" /><strong>14px</strong><span>In small text</span></li>
          <li><AppIcon name="bell" size="16" /><strong>16px</strong><span>In buttons</span></li>
          <li><AppIcon name="bell" size="20" /><strong>20px</strong><span>On its own</span></li>
        </ul>
      </div>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
</script>

<style scoped>
.layout { display: flex; flex-wrap: wrap; align-items: center; gap: 24px 40px; }
.big { position: relative; width: 240px; height: 240px; margin: 8px; border: 1px solid var(--app-accent-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); color: var(--app-action); }
.big svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.big path { stroke: var(--app-hero-grid-minor); stroke-width: 0.1; }
.big path.strong { stroke: var(--app-hero-grid-major); }
rect { fill: none; stroke: var(--tc-accent); stroke-width: 0.12; stroke-dasharray: 0.5 0.4; }
.md-pin { position: absolute; }
p .md-pin { position: static; margin-left: 6px; }
.grid { left: -11px; top: -11px; }
.stroke { right: 24px; top: 100px; }
.edge { right: 8px; bottom: 8px; }
strong { color: var(--tc-text-strong); }
ul { display: flex; gap: 28px; margin: 16px 0 0; padding: 0; list-style: none; }
li { display: flex; flex-direction: column; justify-content: flex-end; margin: 0; }
li strong { margin-top: 10px; }
li span { font-size: 13px; color: var(--tc-text-secondary); }
@media (max-width: 640px) { ul { gap: 14px; } .big { width: 200px; height: 200px; } .stroke { right: 16px; top: 80px; } }
</style>
