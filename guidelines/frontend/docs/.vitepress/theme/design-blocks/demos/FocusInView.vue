<template>
  <DocDemo :label="hidden ? 'A focused Continue button, partly covered by a sticky bar.' : 'A focused Continue button with room around its ring.'">
    <div class="panel" :class="{ hidden }"><span class="ring"><UiButton variant="primary">Continue</UiButton></span><span v-if="hidden" class="sticky">Sticky bar</span></div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';

defineProps({ hidden: { type: Boolean, default: false } });
</script>

<style scoped>
.panel { position: relative; width: 230px; height: 92px; padding: 26px 18px; overflow: hidden; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); background: var(--tc-surface-raised); text-align: left; }
.hidden { padding-top: 34px; }
.ring { display: inline-flex; border-radius: var(--app-radius-md); outline: 2px solid var(--tc-focus-ring); outline-offset: 2px; }
.sticky { position: absolute; inset: auto 0 0; display: grid; place-items: center; height: 42px; border-top: 1px solid var(--tc-border-strong); background: var(--tc-surface-sunken); font-size: 12px; }
</style>
