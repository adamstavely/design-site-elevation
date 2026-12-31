<template>
  <DashScreen title="Permits in the first half of 2026">
    <div class="fact">
      <p class="fact-number">7 in 10<UiNumber size="sm">1</UiNumber></p>
      <div class="min-w-0">
        <p class="mb-2 text-base">permits were decided within ten days</p>
        <p class="pages"><AppIcon v-for="n in 10" :key="n" name="file-text" class="page" :class="{ 'page-on': n <= 7 }" /><UiNumber size="sm" class="ml-1.5">2</UiNumber></p>
      </div>
    </div>
    <DashPart title="Permits waiting">
      <DashLine :width="480" :height="120" area />
      <DashTip :pin="3">Busiest in April: 57</DashTip>
    </DashPart>
    <DashMore :pin="4" />
  </DashScreen>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';
import DashLine from '../screens/DashLine.vue';
import DashMore from '../screens/DashMore.vue';
import DashPart from '../screens/DashPart.vue';
import DashScreen from '../screens/DashScreen.vue';
import DashTip from '../screens/DashTip.vue';

/** An infographic, with its parts numbered */
</script>

<style scoped>
.fact {
  @apply flex flex-wrap items-center gap-x-5 gap-y-2 rounded-tile bg-accent-subtle p-4;
}
.fact-number {
  @apply flex items-center gap-2 text-2xl font-semibold tracking-tight text-chart-1;
}
.pages {
  @apply flex flex-wrap items-center gap-0.5;
}
.page {
  @apply text-xl text-ink-disabled;
}
.page-on {
  @apply text-chart-1;
}
</style>
