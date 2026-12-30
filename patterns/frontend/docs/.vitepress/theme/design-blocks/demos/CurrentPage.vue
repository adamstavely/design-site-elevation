<template>
  <DocDemo :label="colorOnly ? 'A menu where the current page differs only by the color of its text.' : 'A menu where the current page is bold, on a tinted shape.'">
    <div class="menu" :class="{ colorOnly }"><span class="on">Food trucks</span><span>Street events</span><span>Building</span></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

/** A menu with the current page marked, well or by color alone */
defineProps({ colorOnly: { type: Boolean, default: false } });
</script>

<style scoped>
.menu { display: grid; gap: 2px; width: 150px; font-size: 13px; text-align: left; color: var(--tc-text-secondary); }
span { padding: 6px 10px; border-radius: var(--app-radius-md); }
.on { background: var(--tc-accent-subtle); font-weight: 600; color: var(--tc-accent-text); }
.colorOnly .on { background: none; font-weight: 400; }
</style>
