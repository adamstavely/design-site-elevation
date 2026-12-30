<template>
  <PictureWindow title="Field visits, this year" description="A dashboard: a bar chart of visits by quarter, a map of six regions, a color scale from fewer to more, a list of what’s next, and a table of offices.">
    <template #status><PictureMark :number="1" /></template>
    <div class="wide">
      <div class="box">
        <p class="head"><strong class="font-semibold">Visits by quarter</strong><PictureMark :number="2" /></p>
        <svg class="chart" viewBox="0 0 240 120" aria-hidden="true">
          <g v-for="(bar, index) in bars" :key="index">
            <rect :x="14 + index * 56" :y="100 - bar" width="36" :height="bar" rx="3" :class="`shade-${index + 2}`" />
            <text :x="32 + index * 56" y="115" font-size="11" text-anchor="middle" class="chart-label">Q{{ index + 1 }}</text>
          </g>
        </svg>
      </div>
      <div class="box">
        <p class="head"><strong class="font-semibold">By region</strong><PictureMark :number="3" /></p>
        <svg class="chart" viewBox="0 0 200 120" aria-hidden="true">
          <path v-for="[shape, shade] in regions" :key="shape" :d="shape" :class="`region shade-${shade}`" />
        </svg>
      </div>
    </div>
    <p class="scale">Fewer<span class="flex"><i v-for="n in 5" :key="n" :class="`step step-${n}`" /></span>More<PictureMark :number="6" /></p>
    <div class="narrow">
      <div class="box">
        <p class="head"><strong class="font-semibold">What’s next</strong><PictureMark :number="4" /></p>
        <ul class="grid gap-2 text-sm">
          <li v-for="[month, place] in [['May', 'Harbor'], ['June', 'Airport'], ['July', 'Main Street']]" :key="month" class="event"><i class="dot" /><span class="w-9 text-ink-muted">{{ month }}</span>{{ place }}</li>
        </ul>
      </div>
      <div class="offices">
        <p class="head offices-head"><strong class="font-semibold">Offices</strong><PictureMark :number="5" /></p>
        <p v-for="[office, visits] in [['Denver', 96], ['Boston', 78], ['Austin', 62]]" :key="office" class="office"><span>{{ office }}</span><span>{{ visits }}</span></p>
      </div>
    </div>
  </PictureWindow>
</template>

<script setup>
import PictureMark from '../PictureMark.vue';
import PictureWindow from '../PictureWindow.vue';

/** Data visualization's picture */
const bars = [36, 56, 70, 86];
const regions = [
  ['M10 14 L70 8 L74 58 L16 64 Z', 2],
  ['M70 8 L128 14 L124 56 L74 58 Z', 4],
  ['M128 14 L188 10 L192 60 L124 56 Z', 1],
  ['M16 64 L74 58 L78 110 L26 104 Z', 5],
  ['M74 58 L124 56 L130 112 L78 110 Z', 2],
  ['M124 56 L192 60 L180 106 L130 112 Z', 3],
];
</script>

<style scoped>
.wide,
.narrow {
  @apply grid gap-4;
}
.narrow {
  @apply mt-4;
}
.box {
  @apply min-w-0 p-3.5 rounded-card border border-line shadow-control;
}
.head {
  @apply flex items-center justify-between gap-2 mb-2.5 text-sm;
}
.chart {
  @apply block w-full h-28;
}
.chart-label {
  fill: var(--tc-text-secondary);
}
.region {
  stroke: var(--tc-surface-raised);
  stroke-width: 2;
}
.shade-1 { fill: var(--app-seq-blue-1); }
.shade-2 { fill: var(--app-seq-blue-2); }
.shade-3 { fill: var(--app-seq-blue-3); }
.shade-4 { fill: var(--app-seq-blue-5); }
.shade-5 { fill: var(--app-seq-blue-6); }
.step { @apply w-8 h-3; }
.step-1 { background: var(--app-seq-blue-1); }
.step-2 { background: var(--app-seq-blue-2); }
.step-3 { background: var(--app-seq-blue-3); }
.step-4 { background: var(--app-seq-blue-5); }
.step-5 { background: var(--app-seq-blue-6); }
.scale {
  @apply flex flex-wrap items-center gap-2.5 mt-3.5 text-xs text-ink-secondary;
}
.event {
  @apply flex items-center gap-2.5;
}
.dot {
  @apply w-2 h-2 rounded-pill;
  background: var(--app-seq-blue-6);
}
.offices {
  @apply overflow-hidden rounded-card border border-line shadow-control;
}
.offices-head {
  @apply px-3.5 pt-3.5;
}
.office {
  @apply flex justify-between px-3.5 py-1.5 border-t border-line text-sm;
}
@container window (min-width: 30rem) {
  .wide {
    grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  }
  .narrow {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr);
  }
}
</style>
