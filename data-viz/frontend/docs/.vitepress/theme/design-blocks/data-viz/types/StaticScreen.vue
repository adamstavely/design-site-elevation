<template>
  <DashScreen title="Permits this month">
    <div class="grid gap-2.5 sm:grid-cols-3">
      <DashNumber label="Waiting" value="48" change="6 fewer" :pin="1"><div class="shape"><DashLine small :width="100" :height="28" class="flex-1" /></div></DashNumber>
      <DashNumber label="Days to decide" value="9" change="2 more" up :change-pin="2"><div class="shape"><DashLine small :values="[6, 6, 7, 7, 7, 9]" :width="100" :height="28" class="flex-1" /></div></DashNumber>
      <DashNumber label="Decided" value="61" change="4 more" up><div class="shape"><DashLine small :values="[49, 52, 50, 55, 57, 61]" :width="100" :height="28" class="flex-1" /><UiNumber size="sm">3</UiNumber></div></DashNumber>
    </div>
    <p class="foot">Compared with May. Updated today at 9:00 AM<UiNumber size="sm">4</UiNumber></p>
  </DashScreen>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';
import DashLine from '../screens/DashLine.vue';
import DashNumber from '../screens/DashNumber.vue';
import DashScreen from '../screens/DashScreen.vue';

/** A static dashboard, with its parts numbered */
</script>

<style scoped>
.shape {
  @apply flex items-center gap-2 mt-1.5;
}
.foot {
  @apply flex items-center gap-2 text-xs text-ink-secondary;
}
</style>
