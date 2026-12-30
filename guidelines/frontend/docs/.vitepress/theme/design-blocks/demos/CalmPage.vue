<template>
  <DocDemo label="Step 2 of 3 of a form, marked Saved. It asks: Where should we mail your permit? The first choice is picked: 12 Example St, Denver, with a note that says You told us this in step 1. The other choice is Somewhere else. A Continue button is at the left, and Get help at the right.">
    <PictureFrame>
      <div class="page">
        <div class="top"><p>Step 2 of 3 <DocPin n="1" /></p><p>Saved <DocPin n="2" /></p></div>
        <svg class="steps" viewBox="0 0 300 6" preserveAspectRatio="none"><rect v-for="n in 3" :key="n" :x="(n - 1) * 101.5" width="97" height="6" rx="2" :class="{ on: n < 3 }" /></svg>
        <strong>Where should we mail your permit? <DocPin n="3" /></strong>
        <div class="choices"><RadioLine on note="You told us this in step 1">12 Example St, Denver<template #end><DocPin n="4" /></template></RadioLine><RadioLine>Somewhere else</RadioLine></div>
        <div class="end"><UiButton size="sm" variant="primary">Continue</UiButton><p class="help"><AppIcon name="circle-help" />Get help <DocPin n="5" /></p></div>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import UiButton from '../../../../../src/components/ui/UiButton.vue';
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';
import RadioLine from './RadioLine.vue';
</script>

<style scoped>
.page { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 22px; font-size: 13px; }
.top, .end { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }
.top { color: var(--tc-text-secondary); }
.steps { display: block; width: 100%; height: 6px; margin-top: -6px; fill: var(--tc-border-strong); }
.steps .on { fill: var(--tc-accent); }
strong { font-size: 17px; line-height: 24px; font-weight: 600; color: var(--tc-text-strong); }
.choices { display: grid; gap: 10px; padding: 12px 14px; border: 1px solid var(--tc-border-strong); border-radius: var(--app-radius-lg); }
.help { display: flex; align-items: center; gap: 6px; font-weight: 600; color: var(--app-link); }
.help .app-icon { font-size: 16px; }
</style>
