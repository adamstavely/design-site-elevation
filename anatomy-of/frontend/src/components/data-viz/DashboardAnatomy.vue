<template>
  <div class="dashboard">
    <div class="top">
      <p class="title">Permits this month <UiNumber size="sm">1</UiNumber></p>
      <p class="flex items-center gap-2"><span class="filter">All offices <AppIcon name="chevron-down" size="14" /></span><UiNumber size="sm">2</UiNumber></p>
    </div>
    <div class="cards">
      <div v-for="number in NUMBERS" :key="number.label" class="card">
        <p class="label min-h-6">{{ number.label }} <UiNumber v-if="number.pin" size="sm">{{ number.pin }}</UiNumber></p>
        <p class="value">{{ number.value }}</p>
        <p class="label">{{ number.change }}</p>
      </div>
    </div>
    <div class="card">
      <p class="part">Harbor office is slowest <UiNumber size="sm">4</UiNumber></p>
      <div v-for="office in OFFICES" :key="office.name" class="bar-row">
        <span class="w-16 shrink-0">{{ office.name }}</span>
        <span class="track"><span class="bar" :class="office.size" /></span>
        <span class="w-14 shrink-0 text-right">{{ office.days }} days</span>
      </div>
    </div>
    <p class="foot"><span class="details">See all 48 permits</span> <UiNumber size="sm">5</UiNumber><span class="updated">Updated today at 9:00 AM <UiNumber size="sm">6</UiNumber></span></p>
  </div>
</template>

<script setup>
import { UiNumber } from '../ui';

/** A small dashboard with its parts numbered: title, filter, numbers, chart, way to the details, freshness. Goes in an AnnotatedScreen. */
const NUMBERS = [
  { label: 'Waiting', value: '48', change: '6 fewer than May', pin: 3 },
  { label: 'Days to decide', value: '9', change: '2 more than May' },
];
const OFFICES = [
  { name: 'Harbor', days: 12, size: 'bar-long' },
  { name: 'Elm', days: 8, size: 'bar-medium' },
  { name: 'Main', days: 6, size: 'bar-short' },
];
</script>

<style scoped>
.dashboard {
  @apply mx-auto max-w-xl grid gap-3;
}
.top,
.foot {
  @apply flex flex-wrap items-center gap-2;
}
.top {
  @apply justify-between;
}
.title {
  @apply flex items-center gap-2 text-base font-semibold text-ink-strong;
}
.filter {
  @apply inline-flex items-center gap-2 rounded-field border border-line-control px-3 py-1;
}
.cards {
  @apply grid sm:grid-cols-2 gap-3;
}
.card {
  @apply rounded-card border border-line p-4;
}
.label {
  @apply flex items-center gap-2 text-xs text-ink-secondary;
}
.value {
  @apply my-1 text-xl font-semibold text-ink-strong;
}
.part {
  @apply flex items-center gap-2 mb-3 font-semibold text-ink-strong;
}
.bar-row {
  @apply flex items-center gap-3 py-1 text-xs text-ink-secondary;
}
.track {
  @apply flex-1 min-w-0;
}
.bar {
  @apply block h-3 rounded-sm bg-ink-muted;
}
.bar-long {
  @apply w-full bg-chart-1;
}
.bar-medium {
  @apply w-2/3;
}
.bar-short {
  @apply w-1/2;
}
.foot {
  @apply text-xs text-ink-secondary;
}
.details {
  @apply font-medium text-accent-text underline underline-offset-4;
}
.updated {
  @apply flex items-center gap-2 sm:ml-auto;
}
</style>
