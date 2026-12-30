<template>
  <DashScreen title="Permits this month" :pin="pin(1)">
    <template #actions><DashMenu :pin="pin(2)" /></template>
    <div class="numbers">
      <DashNumber label="Waiting" value="48" change="6 fewer than May" :pin="pin(3)" />
      <DashNumber label="Days to decide" value="9" change="2 more than May" up />
    </div>
    <DashPart title="Harbor office is slowest" :pin="pin(4)"><DashBars /></DashPart>
    <p class="foot"><DashLink :pin="pin(5)">See all 48 permits</DashLink><span class="updated">Updated today at 9:00 AM<UiNumber v-if="!plain" size="sm">6</UiNumber></span></p>
  </DashScreen>
</template>

<script setup>
import UiNumber from '../../../../../../src/components/ui/UiNumber.vue';
import DashBars from '../screens/DashBars.vue';
import DashLink from '../screens/DashLink.vue';
import DashMenu from '../screens/DashMenu.vue';
import DashNumber from '../screens/DashNumber.vue';
import DashPart from '../screens/DashPart.vue';
import DashScreen from '../screens/DashScreen.vue';

/** A small dashboard with its parts numbered: title, filter, numbers, chart, way to the details, freshness. Goes in an AnnotatedScreen. */
const props = defineProps({
  /** Without the numbers */
  plain: { type: Boolean, default: false },
});

const pin = (number) => (props.plain ? 0 : number);
</script>

<style scoped>
.numbers {
  @apply grid gap-2.5 sm:grid-cols-2;
}
.foot {
  @apply flex flex-wrap items-center justify-between gap-2;
}
.updated {
  @apply flex items-center gap-2 text-xs text-ink-secondary;
}
</style>
