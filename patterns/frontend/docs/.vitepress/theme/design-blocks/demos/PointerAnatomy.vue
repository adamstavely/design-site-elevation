<template>
  <DocDemo label="A list of permits with two buttons, Owner and Status. A small box points at Owner: See only your permits. Pick your name to hide everyone else’s. Buttons: Try it, Not now, and close.">
    <div class="screen">
      <div class="page"><strong>Permits</strong><p><UiButton size="sm" class="pointed"><AppIcon name="user" />Owner</UiButton><UiButton size="sm">Status</UiButton><DocPin n="1" /></p></div>
      <PointerBox class="box" title="See only your permits" text="Pick your name to hide everyone else’s."><template #title><DocPin n="2" /></template><template #text><DocPin n="3" /></template><template #actions><DocPin n="4" /></template></PointerBox>
    </div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PointerBox from './PointerBox.vue';
</script>

<style scoped>
.screen { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; max-width: 430px; margin: 0 auto; font-size: 13px; }
.page { padding: 14px 16px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); }
strong { font-weight: 600; color: var(--tc-text-strong); }
.page p { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 10px; }
.pointed { outline: 2px solid var(--tc-accent); outline-offset: 2px; }
.page .app-icon { margin-right: 6px; font-size: 14px; }
.screen .box { width: 310px; }
</style>
