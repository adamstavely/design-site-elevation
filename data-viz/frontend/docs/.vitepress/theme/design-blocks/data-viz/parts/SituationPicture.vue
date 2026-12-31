<template>
  <DashDevice v-if="situation === 'wall'" kind="wall">
    <div class="grid justify-items-center gap-1 text-center">
      <p class="text-xs text-ink-secondary">Permits waiting</p>
      <p class="text-2xl font-semibold tracking-tight text-ink-strong">48</p>
      <p class="flex items-center gap-1 text-sm"><AppIcon name="arrow-down" class="text-xs" />6 fewer than May</p>
    </div>
  </DashDevice>

  <div v-else-if="situation === 'side'" class="sheet grid grid-cols-2">
    <div class="p-3"><DashLines :widths="['full', 'long', 'full', 'medium']" /></div>
    <div class="grid gap-1 border-l border-line bg-surface-sunken p-2.5 text-xs">
      <p class="text-ink-secondary">Days to decide</p>
      <p class="text-lg font-semibold text-ink-strong">9</p>
      <DashLine small :values="[6, 6, 7, 7, 7, 9]" :width="96" :height="24" />
      <DashLink>See more</DashLink>
    </div>
  </div>

  <div v-else class="sheet grid gap-2 p-2.5">
    <div class="flex flex-wrap items-center justify-between gap-1"><DashTabs :tabs="['Waiting', 'Staff']" /><DashMenu label="Harbor" /></div>
    <DashLine :width="220" :height="72" />
    <DashBars />
  </div>
</template>

<script setup>
import AppIcon from '../../../../../../src/components/ui/AppIcon.vue';
import DashBars from '../screens/DashBars.vue';
import DashDevice from '../screens/DashDevice.vue';
import DashLine from '../screens/DashLine.vue';
import DashLines from '../screens/DashLines.vue';
import DashLink from '../screens/DashLink.vue';
import DashMenu from '../screens/DashMenu.vue';
import DashTabs from '../screens/DashTabs.vue';

/** A dashboard on a wall, in a side panel or for analysts */
defineProps({
  situation: { type: String, required: true },
});
</script>

<style scoped>
.sheet {
  @apply overflow-hidden rounded-tile border border-line-strong bg-surface-raised text-ink;
}
</style>
