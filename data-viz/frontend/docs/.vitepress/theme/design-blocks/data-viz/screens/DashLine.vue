<template>
  <svg :viewBox="`0 0 ${width} ${height}`" class="line" :class="{ 'line-small': small }" aria-hidden="true">
    <path v-if="area" :d="`M${points[0][0]} ${floor} L${path} L${points.at(-1)[0]} ${floor} Z`" class="line-area" />
    <line v-if="!small" :x1="edge" :y1="floor" :x2="width - edge" :y2="floor" class="line-base" />
    <polyline :points="path" class="line-data" />
    <circle :cx="points.at(-1)[0]" :cy="points.at(-1)[1]" r="3.5" class="line-end" />
    <template v-if="!small">
      <text v-for="(month, index) in MONTHS" :key="month" :x="points[index][0]" :y="height - 5" class="line-month" :text-anchor="index === 0 ? 'start' : index === MONTHS.length - 1 ? 'end' : 'middle'">{{ month }}</text>
    </template>
  </svg>
</template>

<script setup>
import { computed } from 'vue';

/** A drawn line chart of the first six months of a year, or a tiny one with no labels */
const props = defineProps({
  /** Six numbers */
  values: { type: Array, default: () => [40, 44, 51, 57, 54, 48] },
  width: { type: Number, default: 230 },
  height: { type: Number, default: 110 },
  /** The shape only, to sit beside a number */
  small: { type: Boolean, default: false },
  /** Filled in under the line */
  area: { type: Boolean, default: false },
});

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const edge = computed(() => (props.small ? 4 : 8));
const floor = computed(() => props.height - (props.small ? 4 : 20));
const points = computed(() => {
  const top = Math.max(...props.values) * 1.05;
  const bottom = props.small ? Math.min(...props.values) * 0.92 : 0;
  return props.values.map((value, index) => [
    Math.round(edge.value + ((props.width - 2 * edge.value) * index) / (props.values.length - 1)),
    Math.round(floor.value - ((floor.value - edge.value) * (value - bottom)) / (top - bottom)),
  ]);
});
const path = computed(() => points.value.map((point) => point.join(',')).join(' '));
</script>

<style scoped>
.line {
  @apply block w-full h-auto;
}
.line-data {
  @apply fill-none stroke-chart-1 stroke-2;
}
.line-end {
  @apply fill-chart-1;
}
.line-area {
  @apply fill-chart-1 opacity-20;
}
.line-base {
  @apply stroke-line-strong;
}
.line-month {
  @apply fill-ink-secondary text-2xs;
}
</style>
