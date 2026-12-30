<template>
  <DocDemo label="A map of research methods. Left is what people say, and right is what they do. Top is why and how, and bottom is how many and how much. Top left: interviews, diary studies and card sorts. Top right: visits, usability tests and accessibility tests. Bottom left: surveys, SUS and NASA-TLX. Bottom right: tree tests, first-click tests, A/B tests and analytics.">
    <div class="map">
      <p class="top">Why and how</p>
      <p class="left"><span>What people say</span></p>
      <div class="field">
        <ul v-for="(methods, i) in corners" :key="i"><li v-for="[name, step] in methods" :key="name" :class="`step-${step}`">{{ name }}</li></ul>
      </div>
      <p class="right"><span>What people do</span></p>
      <p class="bottom">How many and how much</p>
    </div>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';

// Each corner of the map, and how far in from its left side a method sits
const corners = [
  [['Interviews', 0], ['Diary studies', 1], ['Card sort', 2]],
  [['Visits', 0], ['Usability test', 1], ['Accessibility test', 0]],
  [['SUS and NASA-TLX', 1], ['Survey', 0]],
  [['Tree test', 0], ['First-click test', 1], ['A/B test', 0], ['Analytics', 2]],
];
</script>

<style scoped>
.map { display: grid; grid-template-columns: 24px minmax(0, 1fr) 24px; gap: 8px; align-items: center; font-size: 13px; }
.map > p { font-weight: 600; text-align: center; color: var(--tc-accent-text); }
.top, .bottom { grid-column: 1 / -1; }
.left, .right { display: grid; place-items: center; }
.left span, .right span { writing-mode: vertical-rl; white-space: nowrap; }
.left span { transform: rotate(180deg); }
.field { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); border: 1px solid var(--app-accent-border); border-radius: var(--app-radius-xl); background: var(--tc-surface-raised); font-size: 14px; color: var(--tc-text-primary); }
.field ul { display: grid; align-content: space-evenly; gap: 14px; min-height: 164px; box-sizing: border-box; margin: 0; padding: 20px; list-style: none; }
.field ul:nth-child(odd) { border-right: 1px dashed var(--app-accent-border); }
.field ul:nth-child(-n + 2) { border-bottom: 1px dashed var(--app-accent-border); }
.field li { display: flex; align-items: center; gap: 8px; margin: 0; }
.field li::before { content: ''; flex: none; width: 11px; height: 11px; border-radius: var(--tc-radius-full); background: var(--tc-accent); }
.step-1 { padding-left: 22%; }
.step-2 { padding-left: 44%; }
@media (max-width: 640px) {
  .field ul { padding: 14px 10px; }
  .step-1, .step-2 { padding-left: 0; }
}
</style>
