<template>
  <DashScreen title="Permits">
    <div class="flex flex-wrap items-center justify-between gap-2"><DashTabs :tabs="['Waiting', 'Decided', 'Staff']" :pin="1" /><DashMenu label="Harbor" :pin="2" /></div>
    <div class="grid gap-2.5 sm:grid-cols-2">
      <DashPart title="Waiting, by month" :pin="3"><DashLine :height="116" /></DashPart>
      <DashPart title="Days, by office"><DashBars /><DashTip :pin="4">Harbor: 22 waiting</DashTip></DashPart>
    </div>
    <DashPart title="Harbor permits" :pin="5"><DashList /></DashPart>
    <p class="flex items-center gap-2 text-xs text-ink-secondary">Everything fits on one screen<UiNumber size="sm">6</UiNumber></p>
  </DashScreen>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';
import DashBars from '../screens/DashBars.vue';
import DashLine from '../screens/DashLine.vue';
import DashList from '../screens/DashList.vue';
import DashMenu from '../screens/DashMenu.vue';
import DashPart from '../screens/DashPart.vue';
import DashScreen from '../screens/DashScreen.vue';
import DashTabs from '../screens/DashTabs.vue';
import DashTip from '../screens/DashTip.vue';

/** An analytic dashboard, with its parts numbered */
</script>
