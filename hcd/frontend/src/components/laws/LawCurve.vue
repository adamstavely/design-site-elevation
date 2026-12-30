<template>
  <figure class="law-curve">
    <svg viewBox="0 0 700 220" role="img" aria-label="Line chart. Each time the choices double, from 2 to 4, 8 and 16, the time to choose goes up by about the same amount." class="law-curve-chart">
      <path d="M50 180H680M50 130H680M50 80H680M50 30H680" class="law-curve-grid" />
      <path d="M50 160C70 146 110 130 140 120C180 107 280 90 320 80C400 63 560 50 680 40" class="law-curve-line" />
      <circle v-for="point in points" :key="point.x" :cx="point.x" :cy="point.y" r="5" class="law-curve-dot" />
      <text v-for="point in points" :key="point.label" :x="point.at ?? point.x" y="204" text-anchor="middle" class="law-curve-label">{{ point.label }}</text>
      <text x="50" y="22" class="law-curve-label">Time to choose</text>
      <text x="230" y="204" text-anchor="middle" class="law-curve-label">choices</text>
    </svg>
    <figcaption class="law-curve-note">The shape of the law, not measured data</figcaption>
  </figure>
</template>

<script setup>
/** Hick's Law as a curve: the choices along the bottom, the time to choose up the side */
const points = [
  { x: 50, y: 160, at: 58, label: '2' },
  { x: 140, y: 120, label: '4' },
  { x: 320, y: 80, label: '8' },
  { x: 680, y: 40, at: 672, label: '16' },
];
</script>

<style scoped>
.law-curve {
  @apply rounded-card border border-line bg-surface-raised p-5;
}
.law-curve-chart {
  @apply block w-full;
}
.law-curve-grid {
  @apply fill-none stroke-line;
}
.law-curve-line {
  @apply fill-none stroke-accent;
  stroke-width: 3;
}
.law-curve-dot {
  @apply fill-accent;
}
.law-curve-label {
  @apply fill-ink-secondary;
  font-size: 13px;
}
/* The chart shrinks with the page, so its words grow to stay readable */
@media (max-width: 639px) {
  .law-curve {
    @apply p-3;
  }
  .law-curve-label {
    font-size: 27px;
  }
}
.law-curve-note {
  @apply mt-2 text-sm text-ink-secondary;
}
</style>
