<template>
  <DocDemo plain label="Two answers. Which is right? Rules checker says you need 10 days’ notice, from the street rules, March 2026. Date finder says you need 14 days’ notice, from the city calendar, 2024. Each has a button: Use this one.">
    <div class="answers"><p class="top"><AppIcon name="scale" /><strong>Two answers. Which is right?</strong></p><div class="sides"><div v-for="[who, answer, source] in answers" :key="who"><p class="quiet">{{ who }} says</p><p class="answer">{{ answer }}</p><p class="quiet source">From <PictureLink>{{ source }}</PictureLink></p><UiButton size="sm">Use this one</UiButton></div></div></div>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import PictureLink from './PictureLink.vue';

const answers = [['Rules checker', 'You need 10 days’ notice', 'Street rules, March 2026'], ['Date finder', 'You need 14 days’ notice', 'City calendar, 2024']];
</script>

<style scoped>
.answers { overflow: hidden; margin: 16px 0; border: 1px solid var(--app-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); }
.top { display: flex; align-items: center; gap: 10px; padding: 13px 18px; border-bottom: 1px solid var(--app-border); }
.top .app-icon { font-size: 17px; color: var(--tc-status-warning-fg); }
strong, .answer { font-weight: 600; color: var(--tc-text-strong); }
.sides { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 1px; background: var(--app-border); }
.sides > div { padding: 16px 18px; background: var(--tc-surface-raised); }
.sides .answer { margin: 2px 0 6px; }
.quiet { font-size: 13px; color: var(--tc-text-secondary); }
.sides .source { margin-bottom: 10px; }
</style>
