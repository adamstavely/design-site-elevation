<template>
  <DocDemo :label="shrunk ? 'A phone with a table whose text is too small to read.' : 'A phone where only the table scrolls sideways, inside its own box, with a note: Scroll for more.'">
    <div class="phone"><strong>Permits</strong>
      <div v-if="shrunk" class="tiny"><i v-for="n in 16" :key="n"></i></div>
      <template v-else><p class="table"><b>Main St</b><span>$420</span></p><p class="hint"><AppIcon name="move-horizontal" />Scroll for more</p></template>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** A table on a phone: scrolling in its own box, or `shrunk` to fit */
defineProps({ shrunk: { type: Boolean, default: false } });
</script>

<style scoped>
.phone { display: grid; gap: 8px; width: 150px; box-sizing: border-box; padding: 10px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); font-size: 13px; text-align: left; }
strong, b { font-weight: 600; color: var(--tc-text-strong); }
.table { display: flex; gap: 14px; padding: 7px 8px; border: 1px solid var(--tc-accent); border-radius: var(--app-radius-md); font-size: 12px; }
.hint { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--tc-text-secondary); }
.hint .app-icon { font-size: 13px; }
.tiny { display: grid; grid-template-columns: 3fr 2fr 2fr 2fr; gap: 5px 4px; }
i { height: 3px; border-radius: 2px; background: var(--tc-border-strong); }
</style>
