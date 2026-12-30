<template>
  <ul class="bars">
    <li v-for="office in OFFICES" :key="office.name" class="bar-row">
      <span class="w-12 shrink-0">{{ office.name }}</span>
      <span class="track"><span class="bar" :class="office.size" /></span>
      <span class="w-12 shrink-0 text-right">{{ office.days }} days</span>
    </li>
  </ul>
</template>

<script setup>
/** The drawn bar chart: how long each office takes, with the slowest standing out */
const OFFICES = [
  { name: 'Harbor', days: 12, size: 'bar-long' },
  { name: 'Elm', days: 8, size: 'bar-medium' },
  { name: 'Main', days: 6, size: 'bar-short' },
];
</script>

<style scoped>
.bars {
  @apply grid gap-1.5 text-xs text-ink;
}
.bar-row {
  @apply flex items-center gap-2.5;
}
.track {
  @apply flex-1 min-w-0 rounded-sm bg-fill;
}
.bar {
  @apply block h-3 rounded-sm bg-chart-1 opacity-50;
}
.bar-long {
  @apply w-full opacity-100;
}
.bar-medium {
  @apply w-2/3;
}
.bar-short {
  @apply w-1/2;
}
</style>
