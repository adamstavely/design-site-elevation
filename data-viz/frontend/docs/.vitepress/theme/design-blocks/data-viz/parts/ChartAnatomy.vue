<template>
  <div class="chart">
    <p class="title">Online sign-ups passed phone in March <UiNumber size="sm">1</UiNumber></p>
    <p class="note">Sign-ups per month <UiNumber size="sm">2</UiNumber></p>
    <div class="plot">
      <div class="scale"><span>400</span><span>200</span><span>0 <UiNumber size="sm">3</UiNumber></span></div>
      <div class="area">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="lines" aria-hidden="true">
          <path d="M0 0H100M0 50H100M0 100H100" class="grid-line" />
          <path d="M0 40L20 42L40 45L60 52L80 58L100 62" class="line line-rest" />
          <path d="M0 80L20 66L40 40L60 30L80 24L100 14" class="line line-main" />
        </svg>
      </div>
      <div class="names"><span class="name-main">Online <UiNumber size="sm">4</UiNumber></span><span class="name-rest">Phone <UiNumber size="sm">5</UiNumber></span></div>
      <div class="months"><span v-for="month in MONTHS" :key="month">{{ month }}</span></div>
    </div>
    <p class="note source">From the permits database, updated June 30 <UiNumber size="sm">6</UiNumber></p>
  </div>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';

/** A line chart with its parts numbered: finding, unit, zero, one strong color, names on the lines, source. Goes in an AnnotatedScreen. */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
</script>

<style scoped>
.chart {
  @apply mx-auto max-w-xl;
}
.title {
  @apply flex flex-wrap items-center gap-2 text-base font-semibold text-ink-strong;
}
.note {
  @apply flex flex-wrap items-center gap-2 mt-1 text-ink-secondary;
}
.source {
  @apply mt-4;
}
.plot {
  @apply grid gap-x-3 gap-y-2 mt-5;
  grid-template-columns: auto minmax(0, 1fr) auto;
}
.scale {
  @apply flex flex-col justify-between items-end h-44 text-xs text-ink-secondary;
}
.scale > span {
  @apply flex flex-row-reverse items-center gap-1.5 h-0;
}
.area {
  @apply h-44;
}
.lines {
  @apply block w-full h-full overflow-visible;
}
.lines path {
  fill: none;
  stroke: currentColor;
  vector-effect: non-scaling-stroke;
}
.grid-line {
  @apply text-line;
}
.line-main {
  @apply text-chart-1;
  stroke-width: 3;
}
.line-rest {
  @apply text-ink-muted;
  stroke-width: 2;
}
.names {
  @apply relative w-20 h-44 text-xs;
}
.names > span {
  @apply absolute left-0 flex items-center gap-1.5 -translate-y-1/2;
}
.name-main {
  @apply font-semibold text-ink-strong;
  top: 14%;
}
.name-rest {
  @apply text-ink-secondary;
  top: 62%;
}
.months {
  @apply col-start-2 flex justify-between text-xs text-ink-secondary;
}
/* No width, so each name is centered under its point. Phones have room for every other one */
.months > span {
  @apply flex justify-center w-0;
}
.months > :nth-child(even) {
  @apply invisible sm:visible;
}
</style>
