<template>
  <DocDemo label="A menu link in four states. Resting: plain text. Pointed at: a gray shape behind it. Keyboard focus: a thick outline. Current page: bold, on a tinted shape.">
    <div class="states"><p v-for="[name, look] in states" :key="look"><span class="link" :class="look">Permits</span><span class="name">{{ name }}</span></p></div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

const states = [['Resting', 'rest'], ['Pointed at', 'hover'], ['Keyboard focus', 'focus'], ['Current page', 'current']];
</script>

<style scoped>
.states { display: flex; flex-wrap: wrap; justify-content: space-around; gap: 16px; padding: 22px; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); }
p { display: grid; justify-items: center; gap: 10px; }
.link { padding: 7px 14px; border-radius: var(--app-radius-md); color: var(--tc-text-strong); }
.name { font-size: 13px; color: var(--tc-text-secondary); }
.hover { background: var(--tc-fill-default); }
.focus { outline: 2px solid var(--tc-focus-ring); outline-offset: 2px; }
.current { background: var(--tc-accent-subtle); font-weight: 600; color: var(--tc-accent-text); }
</style>
