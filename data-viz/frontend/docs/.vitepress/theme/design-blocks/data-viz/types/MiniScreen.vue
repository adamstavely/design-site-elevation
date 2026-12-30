<template>
  <DashScreen title="Apply for a building permit">
    <div class="split">
      <div class="page"><DashLines :widths="['full', 'long', 'full', 'medium']" /><span class="button">Start your application</span><DashLines :widths="['long', 'medium']" /></div>
      <div class="panel">
        <p class="flex items-center justify-between gap-2 text-xs text-ink-secondary">Days to decide<UiNumber size="sm">1</UiNumber></p>
        <p class="value">9<UiNumber size="sm">2</UiNumber></p>
        <DashLine small :values="[6, 6, 7, 7, 7, 9]" :width="150" :height="32" />
        <DashMenu :pin="3" />
        <DashLink :pin="4" class="text-xs">See the dashboard</DashLink>
      </div>
    </div>
  </DashScreen>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';
import DashLine from '../screens/DashLine.vue';
import DashLines from '../screens/DashLines.vue';
import DashLink from '../screens/DashLink.vue';
import DashMenu from '../screens/DashMenu.vue';
import DashScreen from '../screens/DashScreen.vue';

/** A mini dashboard inside another page, with its parts numbered */
</script>

<style scoped>
.split {
  @apply grid items-start gap-4 sm:grid-cols-5;
}
.page {
  @apply grid justify-items-start gap-3.5 sm:col-span-3;
}
.page > :first-child,
.page > :last-child {
  @apply w-full;
}
.button {
  @apply rounded-control bg-action px-3 py-1.5 text-sm font-medium text-ink-on-action;
}
.panel {
  @apply grid gap-1.5 rounded-tile border border-accent-border bg-surface-raised p-3 sm:col-span-2;
}
.value {
  @apply flex items-center gap-2 text-xl font-semibold text-ink-strong;
}
</style>
