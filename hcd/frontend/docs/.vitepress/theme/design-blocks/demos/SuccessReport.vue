<template>
  <DocDemo label="A report for January to June called Can people renew by themselves? Finished: 78%, target 80%, was 62%. Usual time: 4 minutes, was 9. Help calls: 31 a week, was 85. A line chart, More people finish since we shortened the form, stays near 62 until the form changes in March, then climbs to 78 in June. Under it is something a person said: I didn’t have to look up my old permit number this time.">
    <PictureFrame size="large">
      <div class="report">
        <div class="top"><strong class="title">Can people renew by themselves? <DocPin n="1" /></strong><span class="quiet">January to June</span></div>
        <div class="numbers"><div v-for="[name, value, note], i in numbers" :key="name"><p class="quiet">{{ name }} <DocPin v-if="!i" n="2" /></p><p class="value">{{ value }}</p><p class="quiet">{{ note }}</p></div></div>
        <div class="box">
          <strong>More people finish since we shortened the form <DocPin n="3" /></strong>
          <p class="quiet">People who finished, out of 100. The dashed line is the day it changed.</p>
          <svg viewBox="0 0 500 96"><path class="axis" d="M4 90H496" /><path class="change" d="M200 6V90" /><path class="line" d="M6 64 102 61 200 61 298 42 396 29 492 21" /><circle cx="492" cy="21" r="4" /></svg>
          <p class="ends quiet"><span>January: 62</span><span>June: 78</span></p>
        </div>
        <div class="said"><strong>What people said <DocPin n="4" /></strong><p>“I didn’t have to look up my old permit number this time.”</p></div>
      </div>
    </PictureFrame>
  </DocDemo>
</template>

<script setup>
import DocDemo from './DocDemo.vue';
import DocPin from './DocPin.vue';
import PictureFrame from './PictureFrame.vue';

const numbers = [['Finished', '78%', 'Target 80%. Was 62%'], ['Usual time', '4 min', 'Was 9 min'], ['Help calls', '31 a week', 'Was 85']];
</script>

<style scoped>
.report { display: grid; grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 18px; font-size: 13px; }
.top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; }
strong { font-weight: 600; color: var(--tc-text-strong); }
.title { font-size: 16px; }
.quiet { font-size: 12px; color: var(--tc-text-secondary); }
.numbers { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 10px; }
.numbers > div, .box { min-width: 0; padding: 12px 14px; border: 1px solid var(--app-border); border-radius: var(--app-radius-lg); }
.numbers .quiet:first-child { min-height: 22px; }
.value { font-size: 22px; line-height: 30px; font-weight: 600; letter-spacing: -0.02em; color: var(--tc-text-strong); }
svg { display: block; width: 100%; margin-top: 8px; fill: none; }
.axis { stroke: var(--tc-border-strong); }
.change { stroke: var(--tc-text-secondary); stroke-dasharray: 4 3; }
.line { stroke: var(--tc-accent); stroke-width: 2.5; stroke-linecap: round; stroke-linejoin: round; }
circle { fill: var(--tc-accent); }
.ends { display: flex; justify-content: space-between; margin-top: 4px; }
.said { padding: 11px 14px; border-radius: var(--app-radius-lg); background: var(--tc-surface-sunken); color: var(--tc-text-secondary); }
</style>
