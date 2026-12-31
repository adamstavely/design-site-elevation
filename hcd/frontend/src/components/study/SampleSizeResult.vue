<template>
  <UiPanel title="You need">
    <div class="grid gap-2" aria-live="polite" aria-atomic="true">
      <p class="text-2xl font-semibold tracking-tight text-ink-strong">{{ people }} people</p>
      <p class="max-w-prose text-md text-ink-secondary">{{ meaning }}</p>
      <p class="max-w-prose text-base text-ink-muted">{{ advice }}</p>
    </div>

    <figure class="grid gap-4 pt-5 border-t border-line-faint">
      <figcaption class="text-base font-semibold text-ink-strong">{{ chart.title }}</figcaption>
      <!-- Drawn at its real size, so the labels never stretch: across in percent, up in pixels -->
      <svg class="chart" role="img" :aria-label="chart.summary">
        <line class="stroke-line-strong" x1="0" x2="100%" :y1="BASE" :y2="BASE" />
        <g v-for="bar in bars" :key="bar.people">
          <rect :class="bar.on ? 'fill-action' : 'bar'" :x="`${bar.left}%`" :y="BASE - bar.height" :width="`${bar.width}%`" :height="bar.height" rx="3" />
          <text v-if="bar.on" class="bar-value" :x="`${bar.middle}%`" :y="BASE - bar.height - 8">{{ bar.label }}</text>
          <text class="bar-people" :class="{ 'bar-people-on': bar.on }" :x="`${bar.middle}%`" :y="BASE + 20">{{ bar.people }}</text>
        </g>
      </svg>
      <p class="text-xs text-center text-ink-muted">Number of people</p>
    </figure>

    <template #footer>
      <span class="text-sm">Know how many? Plan the next step.</span>
      <span class="flex flex-wrap gap-2">
        <UiButton to="/hcd/recruiting-users" trailing-icon="arrow-right">Recruit people</UiButton>
        <UiButton to="/hcd/task-success" variant="primary" trailing-icon="arrow-right">Record your test</UiButton>
      </span>
    </template>
  </UiPanel>
</template>

<script setup>
import { computed } from 'vue';
import { UiButton, UiPanel } from '../ui';
import { chanceOfSeeing, marginOfError, peopleToFind, peopleToMeasure } from '../../utils/studyMath.js';

/** How many people a study needs, and how the answer changes with more or fewer */
const props = defineProps({
  /** find: spot problems · measure: report a success rate */
  goal: { type: String, required: true, validator: (v) => ['find', 'measure'].includes(v) },
  /** find: the problem affects one in this many people · measure: points either way */
  value: { type: Number, required: true },
});

const finding = computed(() => props.goal === 'find');
const people = computed(() => (finding.value ? peopleToFind(1 / props.value) : peopleToMeasure(props.value / 100)));

const meaning = computed(() =>
  finding.value
    ? `You’ll have at least an 85% chance of seeing a problem that affects 1 in ${props.value} people or more.`
    : `Your result will be within about ${props.value} points of the real number, 95% of the time.`,
);
const advice = computed(() => (finding.value ? 'That’s for each round. Fix what you find, then test again.' : 'Too many? Find problems first, and measure later.'));

const chart = computed(() =>
  finding.value
    ? { title: `Chance of seeing a problem that affects 1 in ${props.value} people`, summary: `The chance rises quickly, then levels off. ${people.value} people gives at least 85%.` }
    : { title: 'How far off the result could be, in points', summary: `The result gets closer as you add people. ${people.value} people gives about ${props.value} points either way.` },
);

const BASE = 196;
const TALLEST = 168;
/** The people along the bottom. When measuring they go up in tens, with the answer in place of the nearest one. */
const steps = computed(() => {
  if (finding.value) return Array.from({ length: 20 }, (_, index) => index + 1);
  const tens = Array.from({ length: 10 }, (_, index) => (index + 1) * 10);
  const nearest = tens.reduce((best, n) => (Math.abs(n - people.value) < Math.abs(best - people.value) ? n : best));
  return tens.map((n) => (n === nearest ? people.value : n));
});
const bars = computed(() => {
  const slot = 100 / steps.value.length;
  const most = finding.value ? 1 : marginOfError(steps.value[0]);
  return steps.value.map((n, index) => {
    const amount = finding.value ? chanceOfSeeing(1 / props.value, n) : marginOfError(n);
    return {
      people: n,
      on: n === people.value,
      label: finding.value ? `${Math.round(amount * 100)}%` : `± ${Math.round(amount * 100)}`,
      left: slot * (index + 0.1),
      middle: slot * (index + 0.5),
      width: slot * 0.8,
      height: Math.round((amount / most) * TALLEST),
    };
  });
});
</script>

<style scoped>
.chart {
  @apply block w-full h-56 overflow-visible;
}
.bar {
  fill: var(--app-seq-blue-2);
}
.bar-value,
.bar-people {
  @apply text-xs fill-ink-secondary;
  text-anchor: middle;
}
.bar-value {
  @apply text-sm font-semibold fill-ink-strong;
}
.bar-people-on {
  @apply font-semibold fill-ink-strong;
}
</style>
